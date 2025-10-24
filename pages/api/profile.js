// pages/api/profile.js
import { connectToDatabase } from "../../lib/mongodb";
import Profile from "../../models/Profile";
import { getSession } from "next-auth/react";

export default async function handler(req, res) {
  await connectToDatabase();

  if (req.method === "GET") {
    const profile = await Profile.findOne();
    return res.status(200).json(profile || {});
  }

  // POST / PUT -> protected
  const session = await getSession({ req });
  if (!session || session.user.role !== "admin") {
    return res.status(401).json({ message: "Non autorisé" });
  }

  if (req.method === "POST" || req.method === "PUT") {
    const data = req.body;
    const profile = await Profile.findOneAndUpdate({}, data, { new: true, upsert: true });
    return res.status(200).json(profile);
  }

  res.status(405).json({ message: "Méthode non autorisée" });
}
