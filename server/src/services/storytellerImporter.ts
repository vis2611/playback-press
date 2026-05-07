import { Playback } from '../models/Playback';
import { Chapter } from '../models/Chapter';
import { Book } from '../models/Book';

export interface StorytellerSnapshot {
    step: number;
    timestamp: number;
    file: {
        path: string;
        content: string;
        diff?: string;
    };
    annotations?: Array<{
        id: string;
        text: string;
        line?: number;
    }>;
}

export interface StorytellerExport {
    metadata: {
        title: string;
        description?: string;
        language: string;
        author?: string;
    };
    snapshots: StorytellerSnapshot[];
}

export class StorytellerImporter {

    // Parse uploaded JSON and validate structure
    static validateExport(json: any): StorytellerExport {
        if (!json.metadata?.title || !Array.isArray(json.snapshots)) {
            throw new Error('Invalid Storyteller export: missing metadata.title or snapshots array');
        }

        // Basic snapshot validation
        for (const snap of json.snapshots) {
            if (typeof snap.step !== 'number' || !snap.file?.path) {
                throw new Error(`Invalid snapshot at step ${snap?.step}`);
            }
        }

        return json as StorytellerExport;
    }

    // Convert Storyteller format to our Playback model
    static toPlaybackModel(
        exportData: StorytellerExport,
        chapterSlug: string,
        authorClerkId: string
    ) {
        const snapshots = exportData.snapshots.map(snap => ({
            stepNumber: snap.step,
            timestampMs: snap.timestamp,
            fileName: snap.file.path,
            content: snap.file.content,
            diff: snap.file.diff,
            annotations: (snap.annotations || []).map(ann => ({
                id: ann.id,
                text: ann.text,
                lineStart: ann.line,
                lineEnd: ann.line,
            })),
        }));

        return {
            slug: exportData.metadata.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 100),
            title: exportData.metadata.title,
            language: exportData.metadata.language || 'javascript',
            totalSteps: snapshots.length,
            chapterSlug,
            authorClerkId,
            snapshots,
        };
    }

    // Main import function
    static async importPlayback(
        exportJson: any,
        bookSlug: string,
        chapterSlug: string,
        authorClerkId: string
    ) {
        // 1. Validate input
        const validated = this.validateExport(exportJson);

        // 2. Resolve book & chapter
        const chapter = await Chapter.findOne({ bookSlug, slug: chapterSlug });
        if (!chapter) {
            throw new Error(`Chapter "${chapterSlug}" not found in book "${bookSlug}"`);
        }

        // 3. Check for existing playback with same slug
        const model = this.toPlaybackModel(validated, chapterSlug, authorClerkId);
        const existing = await Playback.findOne({ slug: model.slug });
        if (existing) {
            throw new Error(`Playback "${model.slug}" already exists. Use a different title.`);
        }

        // 4. Create playback
        const playback = await Playback.create({
            ...model,
            chapterId: chapter._id,
            bookSlug,
            isPublished: true, // Require manual review before publishing
        });

        return {
            success: true,
            playbackId: playback._id,
            slug: playback.slug,
            message: `Imported "${playback.title}" (${playback.totalSteps} steps)`,
        };
    }
}