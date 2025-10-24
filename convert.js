import bcrypt from "bcryptjs";

const password = "standupandshine24"; // ton mot de passe admin
const hashed = await bcrypt.hash(password, 10);
console.log(hashed);
