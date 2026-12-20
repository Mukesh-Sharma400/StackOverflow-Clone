// Runs the API on a throwaway in-memory database with sample data, so the app
// can be tried without installing MongoDB. Everything is lost on exit.
import bcrypt from "bcryptjs";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import app from "./app.js";
import Question from "./models/questions.js";
import User from "./models/auth.js";

process.env.JWT_SECRET ??= "demo-only-secret";
const PORT = process.env.PORT ?? 5001;
const hoursAgo = (hours) => new Date(Date.now() - hours * 60 * 60 * 1000);

const mongo = await MongoMemoryServer.create();
await mongoose.connect(mongo.getUri());

const password = await bcrypt.hash("demo1234", 10);
const [asha, ben, chen] = await User.create([
  {
    name: "Asha",
    email: "asha@example.com",
    password,
    about: "Frontend developer who likes small components.",
    tags: ["react.js", "css"],
    joinedOn: hoursAgo(9000),
  },
  { name: "Ben", email: "ben@example.com", password, joinedOn: hoursAgo(2000) },
  { name: "Chen", email: "chen@example.com", password, joinedOn: hoursAgo(90) },
]);

const by = (user) => ({ userId: user.id, userPosted: user.name });
const answerBy = (user, answerBody, hours) => ({
  answerBody,
  userId: user.id,
  userAnswered: user.name,
  answeredOn: hoursAgo(hours),
});

await Question.create([
  {
    ...by(asha),
    questionTitle: "Why does useEffect run twice in development?",
    questionBody:
      "My effect logs twice when the page loads:\n\n```\nuseEffect(() => {\n  console.log(\"mounted\");\n}, []);\n```\n\nIt only happens with `npm run dev`. Is something wrong with my component?",
    questionTags: ["react.js", "javascript"],
    askedOn: hoursAgo(30),
    upVote: [ben.id, chen.id],
    noOfAnswers: 1,
    answer: [
      answerBy(
        ben,
        "That is `StrictMode`. In development React mounts every component twice to surface effects that don't clean up after themselves. Production builds run the effect once.",
        26
      ),
    ],
  },
  {
    ...by(ben),
    questionTitle: "How do I centre a div vertically and horizontally?",
    questionBody:
      "I have tried `margin: auto` but it only centres horizontally.",
    questionTags: ["css", "html"],
    askedOn: hoursAgo(5),
    upVote: [asha.id],
  },
  {
    ...by(chen),
    questionTitle: "Return only some fields from a Mongoose query",
    questionBody:
      "`User.find()` also returns the password hash. How can I leave it out?",
    questionTags: ["mongodb", "node.js", "express.js"],
    askedOn: hoursAgo(1),
  },
]);

app.listen(PORT, () => {
  console.log(`Demo API on http://localhost:${PORT}`);
  console.log("Log in as asha@example.com with the password set in demo.js");
});

process.on("SIGINT", async () => {
  await mongoose.disconnect();
  await mongo.stop();
  process.exit();
});
