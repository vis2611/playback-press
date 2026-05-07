import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IBookmark extends Document {
  clerkUserId: string;
  playbackSlug: string;
  stepNumber: number;
  annotationId?: string;
  note?: string;
  createdAt: Date;
}

const BookmarkSchema = new Schema({
  clerkUserId: { type: String, required: true, index: true },
  playbackSlug: { type: String, required: true },
  stepNumber: { type: Number, required: true },
  annotationId: String,
  note: String,
}, { timestamps: true });

BookmarkSchema.index({ clerkUserId: 1, playbackSlug: 1, stepNumber: 1 }, { unique: true });

export const Bookmark = mongoose.model<IBookmark>('Bookmark', BookmarkSchema);