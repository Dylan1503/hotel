import express from "express";
import { body, param } from "express-validator";
import { getPaymentMethods, initiatePayment, getPaymentStatus, simulatePayment } from "../controllers/paymentsController.js";
import { asyncHandler } from "../middleware/errorHandler.js";
import { validate } from "../middleware/validate.js";
import { paymentLimiter } from "../middleware/security.js";
import { SUPPORTED_METHODS } from "../services/paymentService.js";

const router = express.Router();

router.get("/methods", asyncHandler(getPaymentMethods));

router.post(
  "/initiate",
  paymentLimiter,
  [
    body("reservation_id").isInt({ min: 1 }).withMessage("reservation_id invalide"),
    body("method").isIn(SUPPORTED_METHODS).withMessage("method invalide"),
    // Carte = redirection Papi (pas besoin du numéro). Mobile money = pas
    // de redirection, la confirmation se fait sur le téléphone du client :
    // son numéro est donc obligatoire pour initier la demande.
    body("payer_phone")
      .if(body("method").not().equals("card"))
      .isString().trim().isLength({ min: 6, max: 20 }).withMessage("Numéro de téléphone requis pour ce moyen de paiement"),
  ],
  validate,
  asyncHandler(initiatePayment)
);

// NB: la route /payments/webhook/papi est montée directement dans app.js,
// avant le parseur JSON global, car elle a besoin du corps brut pour
// vérifier la signature HMAC.

// Mode sandbox uniquement (tant qu'un moyen de paiement donné n'a pas ses
// vraies clés) : la page de paiement/suivi appelle ceci pour rejouer un
// retour d'opérateur. Non authentifié, comme le serait un vrai retour
// externe — mais le service refuse tout si ce moyen est configuré ou
// qu'on est en production.
router.post(
  "/simulate/:transactionId",
  [
    param("transactionId").isUUID().withMessage("transactionId invalide"),
    body("status").isIn(["paid", "failed"]).withMessage("status invalide"),
  ],
  validate,
  asyncHandler(simulatePayment)
);

router.get(
  "/:transactionId/status",
  [param("transactionId").isUUID().withMessage("transactionId invalide")],
  validate,
  asyncHandler(getPaymentStatus)
);

export default router;
