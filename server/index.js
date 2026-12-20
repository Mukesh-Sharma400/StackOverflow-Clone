import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

const { CONNECTION_URL, JWT_SECRET, PORT = 5000 } = process.env;

if (!CONNECTION_URL || !JWT_SECRET) {
  console.error("Set CONNECTION_URL and JWT_SECRET (see .env.example)");
  process.exit(1);
}

try {
  await mongoose.connect(CONNECTION_URL);
  app.listen(PORT, () => console.log(`server running on port ${PORT}`));
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
