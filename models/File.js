// models/File.js
import mongoose from 'mongoose';

const FileSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  url: { type: String, required: true },
  public_id: { type: String }, // Cloudinary public_id ou S3 key
  type: { type: String, default: 'file' }, // 'image', 'pdf', 'video', ...
  size: { type: Number, default: 0 },
  mimeType: { type: String, default: '' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  meta: { type: Object, default: {} }, // champs libres (alt text, caption...)
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.File || mongoose.model('File', FileSchema);
