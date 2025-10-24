// scripts/createAdmin.js

// ✅ Charger .env.local AVANT tout autre import pour que process.env fonctionne
import path from "path";
import dotenv from "dotenv";
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import connectMongo from "../lib/mongodb.js"; // export default de lib/mongodb.js

async function createAdmin() {
  try {
    // ✅ Vérification réelle que la variable existe et n’est pas vide
    if (!process.env.MONGODB_URI || process.env.MONGODB_URI.trim() === "") {
      throw new Error("⚠️ ERREUR : MONGODB_URI est vide ou manquant dans .env.local");
    }

    console.log("🔄 Connexion à MongoDB...");
    await connectMongo();
    console.log("✅ Connecté à MongoDB !");

    // ✅ Identifiants admin à créer
    const email = "anagueyvessannong@gmail.com";
    const password = "standupandshine24";

    // Vérifier si l'utilisateur existe déjà
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("✅ Admin déjà existant !");
      console.log(`➡️ Email : ${existing.email}`);
      process.exit(0);
    }

    // Hachage du mot de passe
    const hashed = await bcrypt.hash(password, 10);

    // ✅ Création de l'admin
    await User.create({
      email,
      password: hashed,
      role: "admin",
      name: "Admin Portfolio",
    });

    console.log("🎉 Admin créé avec succès !");
    console.log(`📧 Email : ${email}`);
    console.log(`🔐 Mot de passe : ${password}`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Erreur lors de la création de l'admin :");
    console.error(err);
    process.exit(1);
  }
}

createAdmin();
