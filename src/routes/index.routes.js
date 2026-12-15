import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.middleware.js';
import tracksRoutes from './tracks.routes.js';
import reviewsRoutes from './reviews.routes.js';

const router = Router();

router.get('/health', async (req, res) => res.status(200).json({ status: 'ok' }));
router.use(requireAuth);
router.use('/tracks', tracksRoutes);
router.use('/reviews', reviewsRoutes);

export default router;