import { v4 as uuidv4 } from "uuid";
import { pool } from "../config/db.js";
import { createPaymentLink } from "./payments/papiProvider.js";
import * as mvolaProvider from "./payments/mvolaProvider.js";
import * as orangeMoneyProvider from "./payments/orangeMoneyProvider.js";
import * as airtelMoneyProvider from "./payments/airtelMoneyProvider.js";

export const SUPPORTED_METHODS = ["mvola", "orange_money", "airtel_money", "card"];

// La carte passe par Papi (lien de paiement hébergé, redirection externe).
// MVola/Orange Money/Airtel Money sont en intégration directe : pas de
// redirection, le paiement se confirme sur le téléphone du client, donc un
// numéro de téléphone est obligatoire pour ces 3 moyens.
const MOBILE_PROVIDERS = {
  mvola: mvolaProvider,
  orange_money: orangeMoneyProvider,
  airtel_money: airtelMoneyProvider,
};

// Tant qu'un moyen de paiement n'a pas ses vraies clés API (Papi pour la
// carte, ou les identifiants de l'opérateur pour le mobile money), on
// bascule en mode simulation hors production : ça permet de tester tout le
// parcours sans dépendre d'un compte marchand réel. Dès que les clés sont
// ajoutées pour un moyen donné, sa simulation se désactive automatiquement
// — les autres continuent de fonctionner en simulation indépendamment.
export function isMethodConfigured(method) {
  if (method === "card") return Boolean(process.env.PAPI_API_KEY);
  return MOBILE_PROVIDERS[method]?.isConfigured() ?? false;
}

function isSandboxAllowed() {
  return process.env.NODE_ENV !== "production";
}

/**
 * Démarre un paiement pour une réservation existante.
 * Le montant n'est JAMAIS repris d'une valeur envoyée par le client : on
 * relit la réservation (déjà figée au moment de la création) en base.
 */
export async function initiatePaymentForReservation(reservationId, method, payerPhone) {
  if (!SUPPORTED_METHODS.includes(method)) {
    const err = new Error("Moyen de paiement non supporté");
    err.status = 400;
    throw err;
  }

  if (method !== "card" && !payerPhone) {
    const err = new Error("Numéro de téléphone requis pour ce moyen de paiement");
    err.status = 400;
    throw err;
  }

  const { rows } = await pool.query(
    `SELECT id, montant, statut, payment_status, nom_client, email_client, telephone_client
     FROM reservations WHERE id = $1`,
    [reservationId]
  );

  const reservation = rows[0];
  if (!reservation) {
    const err = new Error("Réservation introuvable");
    err.status = 404;
    throw err;
  }

  if (reservation.statut === "annulee") {
    const err = new Error("Cette réservation a été annulée");
    err.status = 400;
    throw err;
  }

  if (reservation.payment_status === "paye") {
    const err = new Error("Cette réservation est déjà payée");
    err.status = 400;
    throw err;
  }

  if (!reservation.montant || reservation.montant <= 0) {
    const err = new Error("Montant de réservation invalide");
    err.status = 400;
    throw err;
  }

  const transactionId = uuidv4();
  const appBaseUrl = process.env.APP_BASE_URL || "http://localhost:3000";
  const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:5000";
  const configured = isMethodConfigured(method);

  if (!configured && !isSandboxAllowed()) {
    const err = new Error("Ce moyen de paiement n'est pas encore disponible");
    err.status = 503;
    throw err;
  }

  let provider = method === "card" ? "papi" : method;
  let providerReference = null;
  let paymentUrl = null;
  let rawResponse = null;

  if (!configured) {
    // Mode simulation pour CE moyen de paiement précis.
    provider = `${method}_sandbox`;
    rawResponse = { simulated: true };
    if (method === "card") {
      // La carte simule une redirection, comme le ferait vraiment Papi.
      paymentUrl = `${appBaseUrl}/paiement/simulation/${transactionId}`;
    }
    // Pour le mobile money, pas d'URL : en réalité comme en simulation, la
    // confirmation se fait côté téléphone, donc le client reste sur notre
    // page de suivi (qui propose les boutons de simulation si besoin).
  } else if (method === "card") {
    const result = await createPaymentLink({
      transactionId,
      amount: reservation.montant,
      method,
      customerName: reservation.nom_client,
      customerEmail: reservation.email_client,
      customerPhone: reservation.telephone_client,
      returnUrl: `${appBaseUrl}/paiement/retour?transaction_id=${transactionId}`,
      notifyUrl: `${apiBaseUrl}/payments/webhook/papi`,
    });
    providerReference = result.providerReference;
    paymentUrl = result.paymentUrl;
    rawResponse = result.raw;
  } else {
    const result = await MOBILE_PROVIDERS[method].initiateCollection({
      transactionId,
      amount: reservation.montant,
      payerPhone,
      notifyUrl: `${apiBaseUrl}/payments/webhook/${method}`,
    });
    providerReference = result.providerReference;
    rawResponse = result.raw;
  }

  await pool.query(
    `INSERT INTO payments (reservation_id, transaction_id, provider, channel, amount, currency, status, provider_reference, payment_url, payer_phone, raw_response)
     VALUES ($1, $2, $3, $4, $5, 'MGA', 'pending', $6, $7, $8, $9)`,
    [reservation.id, transactionId, provider, method, reservation.montant, providerReference, paymentUrl, payerPhone || null, rawResponse]
  );

  return { transactionId, paymentUrl, sandbox: !configured };
}

/**
 * Applique le statut d'un paiement (appelé depuis le webhook, déjà
 * authentifié par signature, ou depuis la simulation en sandbox).
 * Idempotent.
 */
export async function applyPaymentStatus(transactionId, status, rawPayload) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const { rows } = await client.query("SELECT * FROM payments WHERE transaction_id = $1 FOR UPDATE", [transactionId]);
    const payment = rows[0];
    if (!payment) {
      await client.query("ROLLBACK");
      return null;
    }

    if (payment.status === "paid") {
      await client.query("ROLLBACK"); // déjà réconcilié, rien à faire
      return payment;
    }

    await client.query(
      "UPDATE payments SET status = $1, raw_response = $2, updated_at = NOW() WHERE transaction_id = $3",
      [status, rawPayload, transactionId]
    );

    if (status === "paid") {
      await client.query(
        "UPDATE reservations SET payment_status = 'paye', statut = 'validee' WHERE id = $1",
        [payment.reservation_id]
      );
    } else if (status === "failed") {
      await client.query("UPDATE reservations SET payment_status = 'echoue' WHERE id = $1", [payment.reservation_id]);
    }

    await client.query("COMMIT");
    return { ...payment, status };
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

/**
 * Simule le retour d'un opérateur (mode sandbox uniquement — jamais
 * disponible en production, ni pour un moyen de paiement déjà configuré
 * avec de vraies clés, pour qu'on ne puisse jamais s'en servir pour
 * fabriquer un faux paiement en conditions réelles).
 */
export async function simulatePaymentResult(transactionId, status) {
  if (!isSandboxAllowed()) {
    const err = new Error("Simulation indisponible");
    err.status = 403;
    throw err;
  }

  const { rows } = await pool.query("SELECT provider FROM payments WHERE transaction_id = $1", [transactionId]);
  const payment = rows[0];
  if (!payment || !payment.provider.endsWith("_sandbox")) {
    const err = new Error("Transaction introuvable");
    err.status = 404;
    throw err;
  }

  return applyPaymentStatus(transactionId, status, { simulated: true, simulatedStatus: status });
}

export async function getPaymentByTransactionId(transactionId) {
  const { rows } = await pool.query(
    "SELECT transaction_id, status, amount, currency, channel, provider FROM payments WHERE transaction_id = $1",
    [transactionId]
  );
  return rows[0] || null;
}
