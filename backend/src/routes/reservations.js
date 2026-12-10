import express from 'express';
import { body, param } from 'express-validator';
import {
  getReservations,
  validerReservation,
  annulerReservation,
  addReservation,
  addReservationAdmin,
  deleteReservation,
  updateReservation,
} from '../controllers/reservationsController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { reservationLimiter } from '../middleware/security.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

const idParam = param('id').isInt({ min: 1 }).withMessage('id invalide');

// --- ACTION CLIENT (Publique) ---
router.post(
  '/',
  reservationLimiter,
  [
    body('chambre_id').isInt({ min: 1 }).withMessage('chambre_id invalide'),
    body('nom_client').isString().trim().isLength({ min: 2, max: 150 }).withMessage('Nom invalide'),
    body('email_client').optional({ nullable: true, checkFalsy: true }).isEmail().withMessage('Email invalide').normalizeEmail(),
    body('telephone_client').isString().trim().isLength({ min: 6, max: 30 }).withMessage('Téléphone invalide'),
    body('date_debut').isISO8601().withMessage('Date d\'arrivée invalide'),
    body('date_fin').isISO8601().withMessage('Date de départ invalide'),
  ],
  validate,
  addReservation
);

// --- ACTIONS ADMIN (Protégées) ---
router.get('/', verifyToken, getReservations);

// Réservation créée directement par l'admin (téléphone, guichet...) :
// confirmée immédiatement, sans passer par le paiement en ligne du client.
router.post(
  '/admin',
  verifyToken,
  [
    body('chambre_id').isInt({ min: 1 }).withMessage('chambre_id invalide'),
    body('nom_client').isString().trim().isLength({ min: 2, max: 150 }).withMessage('Nom invalide'),
    body('email_client').optional({ nullable: true, checkFalsy: true }).isEmail().withMessage('Email invalide').normalizeEmail(),
    body('telephone_client').isString().trim().isLength({ min: 6, max: 30 }).withMessage('Téléphone invalide'),
    body('date_debut').isISO8601().withMessage('Date d\'arrivée invalide'),
    body('date_fin').isISO8601().withMessage('Date de départ invalide'),
    body('payment_status').optional().isIn(['non_paye', 'paye']).withMessage('Statut de paiement invalide'),
  ],
  validate,
  addReservationAdmin
);
router.put('/:id/valider', verifyToken, [idParam], validate, validerReservation);
router.put('/:id/annuler', verifyToken, [idParam], validate, annulerReservation);
router.put(
  '/:id',
  verifyToken,
  [
    idParam,
    body('date_debut').isISO8601().withMessage('Date d\'arrivée invalide'),
    body('date_fin').isISO8601().withMessage('Date de départ invalide'),
  ],
  validate,
  updateReservation
);
router.delete('/:id', verifyToken, [idParam], validate, deleteReservation);

export default router;
