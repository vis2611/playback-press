import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IUserProgress extends Document {
  clerkUserId: string;
  playbackId: Types.ObjectId;
  playbackSlug: string;
  lastStepViewed: number;
  completionPercent: number;
  isCompleted: boolean;
  updatedAt: Date;
}

const UserProgressSchema = new Schema({
  clerkUserId: { type: String, required: true, index: true },
  playbackId: { type: Schema.Types.ObjectId, ref: 'Playback', required: true },
  playbackSlug: { type: String, required: true },
  lastStepViewed: { type: Number, default: 1 },
  completionPercent: { type: Number, default: 0 },
  isCompleted: { type: Boolean, default: false },
}, { timestamps: true });

// One progress record per user + playback
UserProgressSchema.index({ clerkUserId: 1, playbackSlug: 1 }, { unique: true });

export const UserProgress = mongoose.model<IUserProgress>('UserProgress', UserProgressSchema);