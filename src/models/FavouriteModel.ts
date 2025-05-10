// models/Favourite.ts
import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IFavourite extends Document {
  userId: Types.ObjectId;
  vaultItemId: Types.ObjectId;
  createdAt: Date;
}

const FavouriteSchema = new Schema<IFavourite>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    vaultItemId: {
      type: Schema.Types.ObjectId,
      ref: 'VaultItem',
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

// Prevent duplicate favorites for the same user + item
FavouriteSchema.index({ userId: 1, vaultItemId: 1 }, { unique: true });

const Favourite =
  mongoose.models.Favourite || mongoose.model<IFavourite>('Favourite', FavouriteSchema);

export default Favourite;
