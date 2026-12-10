// Intégration directe MVola (Telma) — remplace le passage par Papi pour ce
// moyen de paiement. Le portail développeur (developer.mvola.mg/devportal)
// bloque les accès automatisés et n'est lisible qu'une fois le compte
// "MVola Business" approuvé : on n'a donc PAS pu vérifier les champs exacts
// de l'API "paiement marchand" (authentification OAuth2 ?, format de la
// requête, callback). Tant que les vraies informations ne sont pas
// disponibles, ce module reste en mode non configuré : paymentService.js
// bascule alors sur la simulation locale plutôt que d'appeler une API
// deviné à l'aveugle.
//
// Démarche pour obtenir les accès réels : formulaire "Ouvrir un compte
// MVola Business" sur mvola.mg, puis suivre les instructions reçues pour
// accéder au devportal et à sa documentation technique.

export function isConfigured() {
  return Boolean(process.env.MVOLA_CONSUMER_KEY && process.env.MVOLA_CONSUMER_SECRET && process.env.MVOLA_PARTNER_MSISDN);
}

export async function initiateCollection(/* { transactionId, amount, payerPhone, notifyUrl } */) {
  // TODO: implémenter une fois la documentation technique MVola obtenue
  // (après validation du compte MVola Business). Ne pas deviner le format
  // de la requête : une intégration basée sur des suppositions pourrait
  // échouer silencieusement ou, pire, réussir de façon incorrecte.
  const err = new Error("Intégration MVola pas encore disponible (en attente des accès API officiels).");
  err.status = 501;
  throw err;
}
