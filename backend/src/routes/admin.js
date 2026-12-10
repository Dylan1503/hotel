import express from "express";
import { body } from "express-validator";
import {
  loginAdmin,
  changePassword,
  getAllReservations,
  validateReservation,
  deleteReservation
} from "../controllers/adminController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { loginLimiter } from "../middleware/security.js";
import { validate } from "../middleware/validate.js";
import { asyncHandler } from "../middleware/errorHandler.js";

const router = express.Router();

// LOGIN (POST) - Cette route reste publique pour pouvoir se connecter
router.post(
  "/login",
  loginLimiter,
  [
    body("email").isEmail().withMessage("Email invalide").normalizeEmail(),
    body("password").isString().notEmpty().withMessage("Mot de passe requis"),
  ],
  validate,
  asyncHandler(loginAdmin)
);

// --- ROUTES PROTÉGÉES (Seul l'admin connecté peut y accéder) ---
router.put(
  "/password",
  verifyToken,
  [
    body("currentPassword").isString().notEmpty().withMessage("Mot de passe actuel requis"),
    body("newPassword").isString().isLength({ min: 10 }).withMessage("Le nouveau mot de passe doit contenir au moins 10 caractères"),
  ],
  validate,
  asyncHandler(changePassword)
);
router.get("/reservations", verifyToken, asyncHandler(getAllReservations));
router.put("/reservation/:id/validate", verifyToken, asyncHandler(validateReservation));
router.delete("/reservation/:id", verifyToken, asyncHandler(deleteReservation));

export default router;
