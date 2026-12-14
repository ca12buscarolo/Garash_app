import { Router } from 'express';
import tracksRoutes from './tracks.routes.js';
import reviewsRoutes from './reviews.routes.js';

const router = Router();

router.get('/health', async (req, res) => res.status(200).json({ status: 'ok' }));
router.use('/tracks', tracksRoutes);
router.use('/reviews', reviewsRoutes);

export default router;