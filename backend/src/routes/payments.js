import express from "express";
import { body, param } from "express-validator";
import { getPaymentMethods, initiatePayment, getPaymentStatus } from "../controllers/paymentsController.js";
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
  ],
  validate,
  asyncHandler(initiatePayment)
);

// NB: la route /payments/webhook/papi est montée directement dans app.js,
// avant le parseur JSON global, car elle a besoin du corps brut pour
// vérifier la signature HMAC.

router.get(
  "/:transactionId/status",
  [param("transactionId").isUUID().withMessage("transactionId invalide")],
  validate,
  asyncHandler(getPaymentStatus)
);

export default router;
