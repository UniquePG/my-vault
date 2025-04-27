import mongoose, { Schema, Document, models, model } from 'mongoose';

export interface IVaultItem extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  username: string;
  password: string;
  url?: string;
  notes?: string;
  description?: string;
  createdAt: Date;
}

const VaultItemSchema = new Schema<IVaultItem>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  username: { type: String, required: true },
  password: { type: String, required: true },
  url: { type: String },
  notes: { type: String },
  description: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const VaultItem = models.VaultItem || model<IVaultItem>('VaultItem', VaultItemSchema);
export default VaultItem;
