import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();

import { checkEnv } from './config/env.js';
import chambresRoutes from './routes/chambres.js';
import reservationsRoutes from './routes/reservations.js';
import adminRoutes from './routes/admin.js';
import hotelRoutes from './routes/hotel.js';
import paymentsRoutes from './routes/payments.js';
import { corsMiddleware, helmetMiddleware, globalLimiter } from './middleware/security.js';
import { notFoundHandler, errorHandler, asyncHandler } from './middleware/errorHandler.js';
import { papiWebhook } from './controllers/paymentsController.js';

checkEnv();

const app = express();

app.set('trust proxy', 1); // nécessaire derrière un reverse proxy / load balancer pour que le rate-limit lise la vraie IP

app.use(helmetMiddleware);
app.use(corsMiddleware);
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(globalLimiter);

// Le webhook Papi a besoin du corps brut (non encore parsé en JSON) pour
// vérifier sa signature HMAC : il doit donc être monté AVANT le parseur
// JSON global ci-dessous, sinon le corps serait déjà consommé/modifié.
app.post('/payments/webhook/papi', express.raw({ type: '*/*', limit: '1mb' }), asyncHandler(papiWebhook));

app.use(express.json({ limit: '1mb' }));

// Routes
app.use('/chambres', chambresRoutes);
app.use('/reservations', reservationsRoutes);
app.use('/admin', adminRoutes);
app.use('/hotel', hotelRoutes);
app.use('/payments', paymentsRoutes);

// Route test simple pour vérifier le serveur
app.get('/', (req, res) => res.send('API Hôtel OK ✅'));

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
