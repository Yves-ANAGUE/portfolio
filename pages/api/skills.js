// pages/api/skills.js
import connectMongo from "../../lib/mongodb";
import Skill from "../../models/Skill";
import { getSession } from "next-auth/react";

export default async function handler(req, res) {
  await connectMongo();

  if (req.method === "GET") {
    const skills = await Skill.find().sort({ order: 1 });
    return res.status(200).json(skills);
  }

  const session = await getSession({ req });
  if (!session || session.user.role !== "admin") return res.status(401).json({ message: "Non autorisé" });

  if (req.method === "POST") {
    const s = new Skill(req.body);
    await s.save();
    return res.status(201).json(s);
  }
  if (req.method === "PUT") {
    const { id, ...data } = req.body;
    const updated = await Skill.findByIdAndUpdate(id, data, { new: true });
    return res.status(200).json(updated);
  }
  if (req.method === "DELETE") {
    const { id } = req.body;
    await Skill.findByIdAndDelete(id);
    return res.status(200).json({ message: "Supprimé" });
  }

  res.status(405).json({ message: "Méthode non autorisée" });
}
