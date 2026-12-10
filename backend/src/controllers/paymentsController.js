import { initiatePaymentForReservation, applyPaymentStatus, getPaymentByTransactionId, simulatePaymentResult, SUPPORTED_METHODS } from "../services/paymentService.js";
import { verifyWebhookSignature, mapStatus } from "../services/payments/papiProvider.js";

export const getPaymentMethods = async (req, res) => {
  res.json({ methods: SUPPORTED_METHODS });
};

export const initiatePayment = async (req, res) => {
  const { reservation_id, method, payer_phone } = req.body;
  const result = await initiatePaymentForReservation(reservation_id, method, payer_phone);
  res.json(result);
};

// Papi notifie cette URL en serveur-à-serveur après un paiement. La
// confiance vient UNIQUEMENT de la vérification de signature HMAC ci-
// dessous — jamais du contenu du payload seul, qui peut être forgé par
// n'importe qui connaissant l'URL.
export const papiWebhook = async (req, res) => {
  const rawBody = req.body; // Buffer brut (cf. express.raw() monté sur cette route dans app.js)
  const signature = req.headers["x-papi-signature"];

  if (!verifyWebhookSignature(rawBody.toString("utf8"), signature)) {
    return res.status(400).json({ message: "Signature invalide" });
  }

  let payload;
  try {
    payload = JSON.parse(rawBody.toString("utf8"));
  } catch {
    return res.status(400).json({ message: "Payload invalide" });
  }

  // Les noms de champs exacts du webhook Payment Link n'étaient pas
  // documentés publiquement au moment de l'écriture : on couvre les
  // variantes les plus probables et on garde toujours le payload brut en
  // base pour ajuster facilement une fois un vrai webhook de sandbox reçu.
  const transactionId = payload.reference || payload.data?.reference || payload.paymentReference || payload.data?.paymentReference;
  const providerStatus = payload.status || payload.data?.status || payload.paymentStatus || payload.data?.paymentStatus;

  if (transactionId) {
    await applyPaymentStatus(transactionId, mapStatus(providerStatus), payload);
  } else {
    console.warn("⚠️ Webhook Papi reçu sans transaction_id identifiable:", JSON.stringify(payload));
  }

  res.sendStatus(200);
};

// Déclenché par la page /paiement/simulation (mode sandbox, tant que Papi
// n'est pas configuré) : rejoue localement ce que ferait le webhook réel.
export const simulatePayment = async (req, res) => {
  const { transactionId } = req.params;
  const { status } = req.body;
  const payment = await simulatePaymentResult(transactionId, status);
  res.json(payment);
};

// Utilisé par la page de retour / de suivi du frontend. Ne fait que lire
// notre propre base, déjà mise à jour par le webhook vérifié ci-dessus.
export const getPaymentStatus = async (req, res) => {
  const { transactionId } = req.params;
  const payment = await getPaymentByTransactionId(transactionId);

  if (!payment) {
    return res.status(404).json({ message: "Transaction introuvable" });
  }

  res.json(payment);
};
