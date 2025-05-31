import mongoose, { Document, model, models, Schema } from 'mongoose';

export interface IVaultItem extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  username: string;
  password: {
    data: string;
    iv: string;
  };
  url?: string;
  notes?: string;
  description?: string;
  category: string;
  isFavourite?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const VaultItemSchema = new Schema<IVaultItem>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  username: { type: String, required: true },
  password: {
    data: { type: String, required: true },
    iv: { type: String, required: true }
  },
  url: { type: String },
  notes: { type: String },
  category: { type: String, enum: ['email', 'financial', 'social', 'developer', 'entertainment', 'none'], default: 'none' },
  isFavourite: { type: Boolean, default: false },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const VaultItem = models.VaultItem || model<IVaultItem>('VaultItem', VaultItemSchema);
export default VaultItem;
