import { Request, Response } from 'express';
import { StorytellerImporter } from '../services/storytellerImporter';

export const importStorytellerPlayback = async (req: Request, res: Response) => {
    try {
        const authorClerkId = req.auth?.userId;
        if (!authorClerkId) {
            return res.status(401).json({ error: 'Authentication required' });
        }

        const { bookSlug, chapterSlug } = req.body;
        const exportJson = req.body.export; // JSON uploaded from frontend

        if (!bookSlug || !chapterSlug || !exportJson) {
            return res.status(400).json({
                error: 'Missing required fields: bookSlug, chapterSlug, export'
            });
        }

        const result = await StorytellerImporter.importPlayback(
            exportJson,
            bookSlug,
            chapterSlug,
            authorClerkId
        );

        res.status(201).json(result);
    } catch (error: any) {
        console.error('Import error:', error);
        res.status(400).json({
            error: error.message || 'Failed to import playback'
        });
    }
};