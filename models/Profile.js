// models/Profile.js
import mongoose from 'mongoose';

const ProfileSchema = new mongoose.Schema({
  name: { type: String, default: '' },
  title: { type: String, default: '' },
  bio: { type: String, default: '' },
  location: { type: String, default: '' },
  email: { type: String, default: '' },
  github: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  photoUrl: { type: String, default: '' }, // URL stockée (Cloudinary)
  cvUrl: { type: String, default: '' }, // URL public du CV (Cloudinary)
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);
