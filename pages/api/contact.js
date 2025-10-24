// pages/api/contact.js
import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Only POST" });

  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: "Champs manquants" });

  // Configure SMTP via env (optional), sinon log dans console
  const SMTP_HOST = process.env.SMTP_HOST;
  const SMTP_USER = process.env.SMTP_USER;
  const SMTP_PASS = process.env.SMTP_PASS;
  const TO_EMAIL = process.env.TO_EMAIL || process.env.NEXTAUTH_ADMIN_EMAIL || "admin@example.com";

  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: 587,
      secure: false,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${SMTP_USER}>`,
      to: TO_EMAIL,
      subject: `Nouveau message de ${name}`,
      text: `${message}\n\nFrom: ${name} <${email}>`,
    });
    return res.status(200).json({ message: "Message envoyé" });
  } else {
    // fallback: print in server console (useful in dev)
    console.log("Contact message:", { name, email, message });
    return res.status(200).json({ message: "Message reçu (dev mode)" });
  }
}
