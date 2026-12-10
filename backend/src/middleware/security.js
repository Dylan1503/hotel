import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

// Liste blanche d'origines autorisées (séparées par des virgules dans .env)
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

export const corsMiddleware = cors({
  origin: (origin, callback) => {
    // Pas d'origine = appel serveur-à-serveur (webhook, curl, Postman) : autorisé.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origine non autorisée par la politique CORS"));
  },
  credentials: true,
});

export const helmetMiddleware = helmet({
  contentSecurityPolicy: false, // le frontend est servi séparément (React dev server / build statique)
  crossOriginResourcePolicy: { policy: "cross-origin" },
});

// Limite générale : protège toute l'API contre les abus / scraping agressif.
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Trop de requêtes. Merci de réessayer dans quelques minutes." },
});

// Limite stricte sur le login admin : contre le brute-force de mot de passe.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { message: "Trop de tentatives de connexion. Réessayez dans 15 minutes." },
});

// Limite sur la création de réservations : contre le spam de réservations bidons.
export const reservationLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Trop de réservations créées. Merci de réessayer plus tard." },
});

// Limite sur l'initiation de paiement : contre la génération massive de transactions.
export const paymentLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Trop de tentatives de paiement. Merci de réessayer plus tard." },
});
