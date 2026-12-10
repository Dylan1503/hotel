import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  // On récupère le badge dans l'en-tête (Header) de la requête
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(403).json({ message: "Accès refusé. Badge de sécurité manquant." });
  }

  try {
    // On vérifie si le badge est vrai et pas expiré
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded; // On stocke les infos de l'admin (id, email)
    next(); // C'est bon, on laisse passer à la fonction suivante (ex: getAllReservations)
  } catch (err) {
    return res.status(401).json({ message: "Session expirée ou badge invalide." });
  }
};