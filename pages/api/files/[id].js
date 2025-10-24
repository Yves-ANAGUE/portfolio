// pages/api/files/[id].js
import { connectToDatabase } from "../../../lib/mongodb";
import FileModel from "../../../models/File";
import { getSession } from "next-auth/react";
import cloudinary from "../../../lib/storage/cloudinary";

export default async function handler(req, res) {
  await connectToDatabase();
  const { id } = req.query;

  if (req.method === "GET") {
    const file = await FileModel.findById(id);
    if (!file) return res.status(404).json({ message: "Non trouvé" });
    return res.status(200).json(file);
  }

  const session = await getSession({ req });
  if (!session || session.user.role !== "admin") return res.status(401).json({ message: "Non autorisé" });

  if (req.method === "PUT") {
    const data = req.body;
    const updated = await FileModel.findByIdAndUpdate(id, data, { new: true });
    return res.status(200).json(updated);
  }

  if (req.method === "DELETE") {
    const file = await FileModel.findById(id);
    if (!file) return res.status(404).json({ message: "Non trouvé" });

    // delete from cloudinary
    try {
      await cloudinary.uploader.destroy(file.public_id, { resource_type: "auto" });
    } catch (e) {
      console.warn("Erreur suppression Cloudinary:", e.message);
    }

    await FileModel.findByIdAndDelete(id);
    return res.status(200).json({ message: "Supprimé" });
  }

  res.status(405).json({ message: "Méthode non autorisée" });
}
