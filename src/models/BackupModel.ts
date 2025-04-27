import mongoose, { Schema, Document, models, model } from 'mongoose';

export interface IBackup extends Document {
  userId: mongoose.Types.ObjectId;
  encryptedData: string;
  backupDate: Date;
}

const BackupSchema = new Schema<IBackup>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  encryptedData: { type: String, required: true },
  backupDate: { type: Date, default: Date.now }
});

const Backup = models.Backup || model<IBackup>('Backup', BackupSchema);
export default Backup;
