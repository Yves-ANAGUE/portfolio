// models/Project.js
import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true }, // utile pour URL propre
  description: { type: String, default: '' },
  technologies: [{ type: String }],
  coverUrl: { type: String, default: '' }, // image principale (Cloudinary)
  gallery: [{ type: mongoose.Schema.Types.ObjectId, ref: 'File' }], // références fichiers
  videoUrl: { type: String, default: '' }, // URL Cloudinary pour la vidéo si présente
  link: { type: String, default: '' }, // site live
  repo: { type: String, default: '' }, // repo GitHub
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);
