import type { Request, Response } from 'express';
import { UserProgress } from '../models/UserProgress.js';
import { Playback } from '../models/Playback.js';

export const updateProgress = async (req: Request, res: Response) => {
  const userId = req.auth.userId;
  const { slug, step } = req.body;

  try {
    const playback = await Playback.findOne({ slug }).select('totalSteps').lean();
    if (!playback) return res.status(404).json({ error: 'Playback not found' });

    const completion = Math.min(100, (step / playback.totalSteps) * 100);
    const isCompleted = completion >= 95;

    const progress = await UserProgress.findOneAndUpdate(
      { clerkUserId: userId, playbackSlug: slug },
      {
        playbackId: playback._id,
        lastStepViewed: step,
        completionPercent: Math.round(completion * 10) / 10,
        isCompleted,
      },
      { upsert: true, new: true }
    );

    res.json(progress);
  } catch (error) {
    console.error('Progress update error:', error);
    res.status(500).json({ error: 'Failed to update progress' });
  }
};

export const getUserProgress = async (req: Request, res: Response) => {
  const userId = req.auth.userId;
  try {
    const progress = await UserProgress.find({ clerkUserId: userId })
      .sort({ updatedAt: -1 })
      .lean();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
};