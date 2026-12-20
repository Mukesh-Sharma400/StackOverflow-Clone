// Runs the API on a throwaway in-memory database with sample data, so the app
// can be tried without installing MongoDB. Everything is lost on exit.
import bcrypt from "bcryptjs";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import app from "./app.js";
import { sampleQuestions, users } from "./data/sample.js";
import Question from "./models/questions.js";
import User from "./models/auth.js";

process.env.JWT_SECRET ??= "demo-only-secret";
const PORT = process.env.PORT ?? 5001;
const hoursAgo = (hours) => new Date(Date.now() - hours * 60 * 60 * 1000);

const mongo = await MongoMemoryServer.create();
await mongoose.connect(mongo.getUri());

// Only for this local demo. The live site's sample members have secret passwords.
const password = await bcrypt.hash("demo1234", 10);
const saved = await User.create(
  users.map(({ joined, ...user }) => ({
    ...user,
    password,
    joinedOn: hoursAgo(joined),
  }))
);
await Question.create(
  sampleQuestions(
    saved.map((user) => user.id),
    hoursAgo
  )
);

app.listen(PORT, () => {
  console.log(`Demo API on http://localhost:${PORT}`);
  console.log("Log in as asha@example.com with the password set in demo.js");
});
