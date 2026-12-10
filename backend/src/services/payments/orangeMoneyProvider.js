// Intégration directe Orange Money Madagascar — remplace le passage par
// Papi pour ce moyen de paiement. Madagascar est bien listé comme pays
// couvert par l'API "Web Payment" d'Orange (developer.orange.com/apis/om-
// webpay), mais l'accès aux identifiants et à la doc technique (auth,
// callback, sandbox) se fait via un formulaire de demande suivi d'une
// validation manuelle par Orange ("vous recevrez les détails par email") —
// rien n'est public. Tant que ces vraies informations ne sont pas
// disponibles, ce module reste en mode non configuré : paymentService.js
// bascule alors sur la simulation locale plutôt que d'appeler une API
// deviné à l'aveugle.
//
// Démarche pour obtenir les accès réels : formulaire de demande sur
// developer.orange.com ("Apply - Orange Money"), avec compte Orange
// Developer, puis attendre la validation.

export function isConfigured() {
  return Boolean(process.env.ORANGE_MONEY_CLIENT_ID && process.env.ORANGE_MONEY_CLIENT_SECRET && process.env.ORANGE_MONEY_MERCHANT_CODE);
}

export async function initiateCollection(/* { transactionId, amount, payerPhone, notifyUrl } */) {
  // TODO: implémenter une fois la documentation technique Orange Money
  // Madagascar obtenue (après validation de la demande marchand).
  const err = new Error("Intégration Orange Money pas encore disponible (en attente des accès API officiels).");
  err.status = 501;
  throw err;
}
