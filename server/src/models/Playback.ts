import mongoose, { Schema, Document } from 'mongoose';

export interface IAnnotation {
  id: string;
  text: string;
  lineStart?: number;
  lineEnd?: number;
}

export interface ISnapshot {
  stepNumber: number;
  timestampMs: number;
  fileName: string;
  content: string;
  diff?: string; // Unified diff from previous step
  annotations: IAnnotation[];
}

export interface IPlayback extends Document {
  slug: string;
  title: string;
  language: string;
  totalSteps: number;
  snapshots: ISnapshot[];
  createdAt: Date;
  updatedAt: Date;
}

const SnapshotSchema = new Schema({
  stepNumber: { type: Number, required: true, index: true },
  timestampMs: { type: Number, required: true },
  fileName: { type: String, required: true },
  content: { type: String, required: true },
  diff: String,
  annotations: [{
    id: String,
    text: String,
    lineStart: Number,
    lineEnd: Number,
  }],
}, { _id: false });

const PlaybackSchema = new Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  language: { type: String, required: true, default: 'javascript' },
  totalSteps: { type: Number, default: 0 },
  snapshots: [SnapshotSchema],

  // ✅ Yahan add karo
   isPublished: { 
    type: Boolean, 
    default: true,  // ← New imports will auto-publish!
    index: true     // ← Helps with filtering queries
  },
  
  bookId: { type: Schema.Types.ObjectId, ref: 'Book', index: true },
  bookSlug: String,
  chapterId: { type: Schema.Types.ObjectId, ref: 'Chapter', index: true },
  chapterSlug: String,
  authorClerkId: { type: String, required: true, index: true },

}, { timestamps: true });

export const Playback = mongoose.model<IPlayback>('Playback', PlaybackSchema);