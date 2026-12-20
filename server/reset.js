// Deletes every member, question and answer in the database, then adds the
// sample data in data/sample.js. It only shows what it would delete unless you
// add --yes.
//
//   npm run reset            shows what would be deleted
//   npm run reset -- --yes   deletes it and adds the sample data
//
// The sample members get long random passwords that are never shown, so nobody
// can log in as them and change the sample posts.
import "dotenv/config";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { questions, sampleQuestions, users } from "./data/sample.js";
import Question from "./models/questions.js";
import User from "./models/auth.js";

const hoursAgo = (hours) => new Date(Date.now() - hours * 60 * 60 * 1000);

if (!process.env.CONNECTION_URL) {
  console.error("Set CONNECTION_URL in server/.env first");
  process.exit(1);
}
await mongoose.connect(process.env.CONNECTION_URL);
const { host, name } = mongoose.connection;
console.log(`Database "${name}" on ${host}`);
console.log(
  `Now: ${await User.countDocuments()} members, ${await Question.countDocuments()} questions`
);

if (!process.argv.includes("--yes")) {
  console.log(
    `\nWould delete all of them and add ${users.length} sample members and ${questions.length} questions.`
  );
  console.log("Nothing was changed. Add --yes to do it.");
} else {
  await Question.deleteMany({});
  await User.deleteMany({});
  const saved = [];
  for (const { joined, ...user } of users) {
    const password = await bcrypt.hash(randomBytes(24).toString("hex"), 10);
    saved.push(
      await User.create({ ...user, password, joinedOn: hoursAgo(joined) })
    );
  }
  await Question.create(
    sampleQuestions(
      saved.map((user) => user.id),
      hoursAgo
    )
  );
  console.log(
    `\nDone: ${await User.countDocuments()} members, ${await Question.countDocuments()} questions`
  );
}
await mongoose.disconnect();
