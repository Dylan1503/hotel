import { v4 as uuidv4 } from "uuid";
import { pool } from "../config/db.js";
import { createPaymentLink } from "./payments/papiProvider.js";

export const SUPPORTED_METHODS = ["mvola", "orange_money", "airtel_money", "card"];

/**
 * Démarre un paiement pour une réservation existante via Papi.
 * Le montant n'est JAMAIS repris d'une valeur envoyée par le client : on
 * relit la réservation (déjà figée au moment de la création) en base.
 */
export async function initiatePaymentForReservation(reservationId, method) {
  if (!SUPPORTED_METHODS.includes(method)) {
    const err = new Error("Moyen de paiement non supporté");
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

  await pool.query(
    `INSERT INTO payments (reservation_id, transaction_id, provider, channel, amount, currency, status, provider_reference, payment_url, raw_response)
     VALUES ($1, $2, 'papi', $3, $4, 'MGA', 'pending', $5, $6, $7)`,
    [reservation.id, transactionId, method, reservation.montant, result.providerReference, result.paymentUrl, result.raw]
  );

  return { transactionId, paymentUrl: result.paymentUrl };
}

/**
 * Applique le statut d'un paiement (appelé depuis le webhook, déjà
 * authentifié par signature). Idempotent.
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

export async function getPaymentByTransactionId(transactionId) {
  const { rows } = await pool.query(
    "SELECT transaction_id, status, amount, currency, channel FROM payments WHERE transaction_id = $1",
    [transactionId]
  );
  return rows[0] || null;
}
