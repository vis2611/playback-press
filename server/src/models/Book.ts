import mongoose, { Schema, Document } from 'mongoose';

export interface IBook extends Document {
  slug: string;
  title: string;
  description?: string;
  language: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  coverImageUrl?: string;
  authorName: string;
  authorClerkId: string;
  tags: string[];
  estimatedReadTimeMin?: number;
  isPublished: boolean;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: String,
  language: { type: String, required: true },
  level: { 
    type: String, 
    enum: ['beginner', 'intermediate', 'advanced'], 
    default: 'beginner' 
  },
  coverImageUrl: String,
  authorName: { type: String, required: true },
  authorClerkId: { type: String, required: true, index: true },
  tags: [String],
  estimatedReadTimeMin: Number,
  isPublished: { type: Boolean, default: true, index: true },
  viewCount: { type: Number, default: 0 },
}, { timestamps: true });

export const Book = mongoose.model<IBook>('Book', BookSchema);