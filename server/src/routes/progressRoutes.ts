// server/src/routes/progressRoutes.ts
import { Router } from 'express';
import { protectRoute } from '../middleware/auth'; // ← Updated import
import { updateProgress, getUserProgress } from '../controllers/progressController';

const router = Router();

// Apply auth protection to all routes in this file
router.use(protectRoute);

router.post('/update', updateProgress);
router.get('/me', getUserProgress);

export default router;