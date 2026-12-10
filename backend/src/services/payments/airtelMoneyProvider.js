// Intégration directe Airtel Money Madagascar — remplace le passage par
// Papi pour ce moyen de paiement. Leur portail développeur
// (developers.airtel.africa) est rendu entièrement en JavaScript côté
// client : on n'a pas pu vérifier si Madagascar fait partie des pays
// couverts par leur API de collecte, ni les détails techniques (auth,
// callback, sandbox). Tant que ce n'est pas confirmé directement auprès
// d'Airtel Madagascar, ce module reste en mode non configuré :
// paymentService.js bascule alors sur la simulation locale plutôt que
// d'appeler une API deviné à l'aveugle — voire inexistante pour ce pays.
//
// Démarche pour obtenir les accès réels : contacter directement Airtel
// Money Madagascar (pas de formulaire self-service identifié) pour
// confirmer la couverture et obtenir les accès développeur.

export function isConfigured() {
  return Boolean(process.env.AIRTEL_MONEY_CLIENT_ID && process.env.AIRTEL_MONEY_CLIENT_SECRET);
}

export async function initiateCollection(/* { transactionId, amount, payerPhone, notifyUrl } */) {
  // TODO: implémenter une fois la couverture Madagascar confirmée et la
  // documentation technique Airtel Money obtenue.
  const err = new Error("Intégration Airtel Money pas encore disponible (en attente de confirmation de couverture et des accès API).");
  err.status = 501;
  throw err;
}
