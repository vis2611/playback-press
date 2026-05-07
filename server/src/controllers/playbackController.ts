import { Request, Response } from 'express';
import { Playback } from '../models/Playback';

// ─────────────────────────────────────────────
// Get all published playbacks
// ─────────────────────────────────────────────
export const getAllPlaybacks = async (_req: Request, res: Response) => {
  try {
    const playbacks = await Playback.find({ isPublished: true })
      .select('slug title language totalSteps bookSlug chapterSlug authorClerkId createdAt')
      .sort({ createdAt: -1 })
      .lean();

    return res.json(playbacks);
  } catch (error) {
    console.error('Fetch playbacks error:', error);
    return res.status(500).json({ error: 'Failed to fetch playbacks' });
  }
};

// ─────────────────────────────────────────────
// Get playback timeline (steps)
// ─────────────────────────────────────────────
export const getPlaybackTimeline = async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const playback = await Playback.findOne({ slug })
      .select('title language totalSteps snapshots')
      .lean();

    if (!playback) {
      return res.status(404).json({ error: 'Playback not found' });
    }

    const steps = Array.isArray(playback.snapshots) ? playback.snapshots : [];

    return res.json({
      playback: {
        id: String(playback._id),
        title: playback.title,
        language: playback.language,
        totalSteps: playback.totalSteps,
      },
      steps,
    });
  } catch (error) {
    console.error('Timeline fetch error:', error);
    return res.status(500).json({ error: 'Failed to fetch timeline' });
  }
};

// ─────────────────────────────────────────────
// Get playbacks for a specific chapter

export const getChapterPlaybacks = async (req: Request, res: Response) => {
  try {
    const { bookSlug, chapterSlug } = req.query;
    const { Playback } = await import('../models/Playback');

    if (!bookSlug || !chapterSlug) {
      return res.status(400).json({ error: 'bookSlug and chapterSlug are required' });
    }

    const playbacks = await Playback.find({
      bookSlug,
      chapterSlug,  // ← This ensures only playbacks from THIS chapter
      isPublished: true
    })
      .select('slug title totalSteps language createdAt')
      .sort({ createdAt: 1 })
      .lean();

    res.json(playbacks);
  } catch (error) {
    console.error('Fetch chapter playbacks error:', error);
    res.status(500).json({ error: 'Failed to fetch playbacks' });
  }
};