// models/Skill.js
import mongoose from 'mongoose';

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, default: '' }, // optional: beginner/intermediate/advanced
  order: { type: Number, default: 0 }, // pour trier l'affichage
});

export default mongoose.models.Skill || mongoose.model('Skill', SkillSchema);
