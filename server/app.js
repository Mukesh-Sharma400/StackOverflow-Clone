import cors from "cors";
import express from "express";
import userRoutes from "./routes/users.js";
import answerRoutes from "./routes/Answers.js";
import questionRoutes from "./routes/Questions.js";

const app = express();

// The host's proxy sits in front of the app; the rate limiter needs the real IP.
app.set("trust proxy", 1);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("This is a stack overflow clone API");
});

app.use("/user", userRoutes);
app.use("/answer", answerRoutes);
app.use("/questions", questionRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

// Express 5 also sends rejected async handlers here.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  res.status(status).json({
    message: status >= 500 ? "Something went wrong" : error.message,
  });
});

export default app;
