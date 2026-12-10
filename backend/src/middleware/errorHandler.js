// Enveloppe un handler async : toute exception/rejet part vers errorHandler
// au lieu de laisser la requête bloquée sans réponse.
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({ message: "Route introuvable" });
};

export const errorHandler = (err, req, res, next) => {
  console.error("🔥 Erreur:", err.message);

  if (err.message === "Origine non autorisée par la politique CORS") {
    return res.status(403).json({ message: "Origine non autorisée" });
  }

  const status = err.status || 500;
  const isProd = process.env.NODE_ENV === "production";

  res.status(status).json({
    message: status === 500 ? "Erreur serveur" : err.message,
    ...(isProd ? {} : { detail: err.message, stack: err.stack }),
  });
};
