// lib/mongodb.js
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

// ✅ Vérification que la variable existe
if (!MONGODB_URI || MONGODB_URI.trim() === "") {
  throw new Error("⚠️ MONGODB_URI non défini ou vide dans .env.local");
}

// Cache global pour éviter plusieurs connexions en dev/hot-reload
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectMongo() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      // tu peux ajouter d'autres options ici si nécessaire
    };

    // Connection à MongoDB
    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

// ✅ Export par défaut pour l'import dans createAdmin.js
export default connectMongo;
