// models/Category.ts
import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ICategory extends Document {
  userId: Types.ObjectId;
  categoryName: string;
  icon?: string; // Optional: for UI (e.g., 🏦 for bank, 📧 for email)
  createdAt: Date;
  updatedAt: Date;
  status: number;
}

const CategorySchema = new Schema<ICategory>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    categoryName: {
      type: String,
      required: true,
      trim: true,
    },
    icon: {
      type: String,
      trim: true,
    },
    status: {
      type: Number,
      default: 1,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate category names per user
CategorySchema.index({ userId: 1, categoryName: 1 }, { unique: true });

const Category =
  mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);

export default Category;
