// pages/api/projects.js
import connectMongo from "../../lib/mongodb";
import Project from "../../models/Project";
import { getSession } from "next-auth/react";
import slugify from "slugify";

export default async function handler(req, res) {
  await connectMongo();

  if (req.method === "GET") {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    return res.status(200).json(projects);
  }

  const session = await getSession({ req });
  if (!session || session.user.role !== "admin") {
    return res.status(401).json({ message: "Non autorisé" });
  }

  if (req.method === "POST") {
    const body = req.body;
    const slug = body.slug || slugify(body.title || "project", { lower: true, strict: true });
    const project = new Project({ ...body, slug });
    await project.save();
    return res.status(201).json(project);
  }

  if (req.method === "PUT") {
    const { id, ...data } = req.body;
    const project = await Project.findByIdAndUpdate(id, data, { new: true });
    return res.status(200).json(project);
  }

  if (req.method === "DELETE") {
    const { id } = req.body;
    await Project.findByIdAndDelete(id);
    return res.status(200).json({ message: "Supprimé" });
  }

  res.status(405).json({ message: "Méthode non autorisée" });
}
