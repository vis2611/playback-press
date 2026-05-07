import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IChapter extends Document {
  bookId: Types.ObjectId;
  bookSlug: string;
  chapterNumber: number;
  slug: string;
  title: string;
  description?: string;
  estimatedDurationMin?: number;
  playbackCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const ChapterSchema = new Schema({
  bookId: { type: Schema.Types.ObjectId, ref: 'Book', required: true },
  bookSlug: { type: String, required: true, index: true },
  chapterNumber: { type: Number, required: true },
  slug: { type: String, required: true },
  title: { type: String, required: true },
  description: String,
  estimatedDurationMin: Number,
  playbackCount: { type: Number, default: 0 },
}, { timestamps: true });

// Compound unique index
ChapterSchema.index({ bookSlug: 1, slug: 1 }, { unique: true });
ChapterSchema.index({ bookSlug: 1, chapterNumber: 1 }, { unique: true });

export const Chapter = mongoose.model<IChapter>('Chapter', ChapterSchema);