// pages/api/files/index.js
import { connectToDatabase } from "../../../lib/mongodb";
import FileModel from "../../../models/File";
import { getSession } from "next-auth/react";
import formidable from "formidable";
import cloudinary from "../../../lib/storage/cloudinary";

export const config = { api: { bodyParser: false } };

async function parseForm(req) {
  const form = new formidable.IncomingForm();
  return await new Promise((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });
}

export default async function handler(req, res) {
  await connectToDatabase();

  if (req.method === "GET") {
    const list = await FileModel.find().sort({ createdAt: -1 });
    return res.status(200).json(list);
  }

  // POST -> upload (admin only)
  const session = await getSession({ req });
  if (!session || session.user.role !== "admin") return res.status(401).json({ message: "Non autorisé" });

  if (req.method === "POST") {
    try {
      const { files, fields } = await parseForm(req);
      const fileKey = Object.keys(files)[0];
      const file = files[fileKey];

      // upload to cloudinary via stream
      const streamUpload = (file) => {
        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { resource_type: "auto", folder: "portfolio" },
            (error, result) => {
              if (result) resolve(result);
              else reject(error);
            }
          );
          const fs = require("fs");
          const readStream = fs.createReadStream(file.filepath);
          readStream.pipe(stream);
        });
      };

      const result = await streamUpload(file);

      const doc = new FileModel({
        filename: file.originalFilename,
        url: result.secure_url,
        public_id: result.public_id,
        type: file.mimetype.split("/")[0],
        size: file.size,
        mimeType: file.mimetype,
        meta: fields || {},
        uploadedBy: session.user.id,
      });
      await doc.save();
      return res.status(201).json(doc);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "Erreur upload", error: err.message });
    }
  }

  res.status(405).json({ message: "Méthode non autorisée" });
}
