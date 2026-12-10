import axios from "axios";
import crypto from "crypto";

// Intégration Papi (papi.mg) : agrégateur malgache qui couvre carte
// Visa/Mastercard (fournisseur "BRED"), MVola, Orange Money et Airtel
// Money derrière une seule API. On utilise l'API "Payment Link" (lien de
// paiement hébergé) plutôt que l'API "paiement direct" : elle couvre les
// 4 moyens de paiement de façon uniforme (le client est toujours redirigé
// vers une page Papi), alors que l'API directe ne gère pas la carte et
// exige un code temporaire Orange Money composé par le client avant
// l'appel. Doc : https://docs.papi.mg/

const BASE_URL = process.env.PAPI_BASE_URL || "https://app.papi.mg/engine/api";

const PROVIDER_MAP = {
  mvola: "MVOLA",
  orange_money: "ORANGE_MONEY",
  airtel_money: "AIRTEL_MONEY",
  card: "BRED",
};

function assertConfigured() {
  if (!process.env.PAPI_API_KEY) {
    const err = new Error("Papi n'est pas configuré (clé API manquante).");
    err.status = 503;
    throw err;
  }
}

export async function createPaymentLink({ transactionId, amount, method, customerName, customerEmail, customerPhone, returnUrl, notifyUrl }) {
  assertConfigured();

  const provider = PROVIDER_MAP[method];
  if (!provider) {
    const err = new Error("Moyen de paiement non supporté");
    err.status = 400;
    throw err;
  }

  const payload = {
    amount: Math.round(amount),
    currency: "MGA",
    reference: transactionId,
    description: `Reservation ${transactionId}`.slice(0, 255),
    clientName: customerName,
    payerPhone: customerPhone,
    provider,
    successUrl: returnUrl,
    failureUrl: returnUrl,
    notificationUrl: notifyUrl,
    lang: "fr",
  };

  // Le client peut ne pas avoir laissé d'email (champ optionnel côté
  // réservation) : on omet le champ plutôt que d'envoyer une valeur vide.
  if (customerEmail) {
    payload.payerEmail = customerEmail;
  }

  const { data } = await axios.post(`${BASE_URL}/payment-links`, payload, {
    headers: {
      Token: process.env.PAPI_API_KEY,
      "Content-Type": "application/json",
    },
    timeout: 20000,
  });

  return {
    paymentUrl: data.data.paymentLink,
    providerReference: data.data.paymentReference,
    raw: data,
  };
}

/**
 * Vérifie la signature du webhook Papi (header `X-Papi-Signature:
 * t=<unix>,v1=<hex>`, HMAC-SHA256 de `t + "." + corps_brut`). C'est ce
 * contrôle — pas le contenu du payload — qui garantit que la notification
 * vient bien de Papi et n'a pas été forgée par un tiers.
 */
export function verifyWebhookSignature(rawBody, signatureHeader) {
  if (!signatureHeader || !process.env.PAPI_WEBHOOK_SECRET) return false;

  const parts = Object.fromEntries(
    signatureHeader.split(",").map((p) => p.split("=").map((s) => s.trim()))
  );
  const { t, v1 } = parts;
  if (!t || !v1) return false;

  const age = Math.abs(Date.now() / 1000 - Number(t));
  if (!Number.isFinite(age) || age > 300) return false;

  const expected = crypto
    .createHmac("sha256", process.env.PAPI_WEBHOOK_SECRET)
    .update(`${t}.${rawBody}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");
  const givenBuf = Buffer.from(v1, "hex");
  if (expectedBuf.length !== givenBuf.length) return false;

  return crypto.timingSafeEqual(expectedBuf, givenBuf);
}

export function mapStatus(papiStatus) {
  switch (papiStatus) {
    case "SUCCESS":
      return "paid";
    case "FAILED":
    case "EXPIRED":
      return "failed";
    default:
      return "pending";
  }
}
