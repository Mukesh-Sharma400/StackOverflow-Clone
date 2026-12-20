import Question from "../models/questions.js";
import User from "../models/auth.js";
import { InputError, readTags, readText } from "../utils/input.js";

const notFound = (res) =>
  res.status(404).json({ message: "Question not found" });

export const AskQuestion = async (req, res) => {
  const questionTitle = readText(req.body, "questionTitle", {
    label: "Title",
    min: 15,
    max: 150,
    words: true,
  });
  const questionBody = readText(req.body, "questionBody", {
    label: "Body",
    min: 30,
    max: 30000,
    words: true,
  });
  const questionTags = readTags(req.body?.questionTags, { min: 1, max: 5 });

  const author = await User.findById(req.userId);
  if (!author) return res.status(401).json({ message: "Log in to continue" });

  const question = await Question.create({
    questionTitle,
    questionBody,
    questionTags,
    userPosted: author.name,
    userId: req.userId,
  });
  res.status(200).json(question);
};

export const getAllQuestions = async (req, res) => {
  res.status(200).json(await Question.find().sort("-askedOn"));
};

export const voteQuestion = async (req, res) => {
  const { id: _id } = req.params;
  const { userId } = req;
  const value = req.body?.value;
  if (value !== "upVote" && value !== "downVote") {
    throw new InputError("Vote must be upVote or downVote");
  }
  const opposite = value === "upVote" ? "downVote" : "upVote";

  // Voting the same way again takes the vote back.
  const undone = await Question.updateOne(
    { _id, [value]: userId },
    { $pull: { [value]: userId } }
  );
  if (undone.matchedCount === 0) {
    const voted = await Question.updateOne(
      { _id },
      { $addToSet: { [value]: userId }, $pull: { [opposite]: userId } }
    );
    if (voted.matchedCount === 0) return notFound(res);
  }
  res.status(200).json({ message: "Voted" });
};

export const deleteQuestion = async (req, res) => {
  const question = await Question.findById(req.params.id);
  if (!question) return notFound(res);
  if (question.userId !== req.userId) {
    return res
      .status(403)
      .json({ message: "You can only delete your own questions" });
  }
  await question.deleteOne();
  res.status(200).json({ message: "Question deleted" });
};
