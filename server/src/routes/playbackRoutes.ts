// server/src/routes/playbackRoutes.ts
import { Router } from 'express';
import { getAllPlaybacks, getPlaybackTimeline, getChapterPlaybacks } from '../controllers/playbackController';

const router = Router();

// ✅ ROUTE 1: Get all published playbacks (MUST come first!)
router.get('/', getAllPlaybacks);

// ✅ ROUTE 2: Get single playback timeline (dynamic route comes second)
router.get('/:slug/timeline', getPlaybackTimeline);

router.get('/chapter', getChapterPlaybacks);

export default router;