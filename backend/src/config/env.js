// Vérifie au démarrage que la configuration est exploitable, plutôt que de
// tomber en erreur confuse (ou pire, de démarrer en silence avec des valeurs
// par défaut non sécurisées) plus tard dans une requête.
const WEAK_SECRETS = ["monsecretpourjwt123", "secret", "changeme", "test"];

export function checkEnv() {
  const problems = [];

  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    problems.push("JWT_SECRET doit être défini et contenir au moins 32 caractères aléatoires.");
  } else if (WEAK_SECRETS.includes(process.env.JWT_SECRET)) {
    problems.push("JWT_SECRET utilise une valeur par défaut connue : générez-en une nouvelle.");
  }

  if (!process.env.DB_PASSWORD) {
    problems.push("DB_PASSWORD n'est pas défini.");
  }

  const isProd = process.env.NODE_ENV === "production";
  if (isProd && (!process.env.CORS_ORIGIN || process.env.CORS_ORIGIN.includes("localhost"))) {
    problems.push("CORS_ORIGIN doit pointer vers le(s) vrai(s) domaine(s) du site en production.");
  }

  if (isProd && (!process.env.PAPI_API_KEY || !process.env.PAPI_WEBHOOK_SECRET)) {
    console.warn("⚠️  Papi non configuré (PAPI_API_KEY / PAPI_WEBHOOK_SECRET manquants) : les paiements seront indisponibles.");
  }

  if (problems.length > 0) {
    console.error("❌ Configuration invalide :");
    problems.forEach((p) => console.error("   - " + p));
    if (isProd) process.exit(1);
  }
}
