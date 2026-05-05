import { Router } from 'express';
import { protectRoute } from '../middleware/auth';
import { importStorytellerPlayback } from '../controllers/importController';

const router = Router();

// Authors only: import new playbacks
router.post('/storyteller', protectRoute, importStorytellerPlayback);

export default router;