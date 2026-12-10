import express from 'express';
import { body, param } from 'express-validator';
import {
  getChambres,
  getChambreById,
  addChambre,
  updateChambre,
  deleteChambre
} from '../controllers/chambresController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

const idParam = param('id').isInt({ min: 1 }).withMessage('id invalide');

const chambreRules = [
  body('nom').isString().trim().isLength({ min: 2, max: 150 }).withMessage('Nom invalide'),
  body('type').isString().trim().isLength({ min: 2, max: 50 }).withMessage('Type invalide'),
  body('prix').isFloat({ min: 0 }).withMessage('Prix invalide'),
  body('description').optional({ nullable: true }).isString().isLength({ max: 5000 }),
];

// --- ROUTES PUBLIQUES (Tout le monde peut voir) ---
router.get('/', getChambres);
router.get('/:id', [idParam], validate, getChambreById);

// --- ROUTES PRIVÉES (Seul l'admin connecté avec son badge peut agir) ---
router.post('/', verifyToken, chambreRules, validate, addChambre);
router.put('/:id', verifyToken, [idParam, ...chambreRules], validate, updateChambre);
router.delete('/:id', verifyToken, [idParam], validate, deleteChambre);

export default router;
