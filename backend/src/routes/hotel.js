import express from 'express';
import { body } from 'express-validator';
import { getHotelConfig, updateHotelConfig } from '../controllers/hotelController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

router.get('/', asyncHandler(getHotelConfig));

router.put(
  '/',
  verifyToken,
  [
    body('nom').isString().trim().isLength({ min: 2, max: 150 }),
    body('adresse').isString().trim().isLength({ min: 5, max: 255 }),
    body('latitude').isFloat({ min: -90, max: 90 }),
    body('longitude').isFloat({ min: -180, max: 180 }),
    body('email').optional({ nullable: true }).isEmail(),
    body('telephone').optional({ nullable: true }).isString().isLength({ max: 30 }),
  ],
  validate,
  asyncHandler(updateHotelConfig)
);

export default router;
