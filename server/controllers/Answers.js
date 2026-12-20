import Question from "../models/questions.js";
import User from "../models/auth.js";
import { readText } from "../utils/input.js";

export const postAnswer = async (req, res) => {
  const answerBody = readText(req.body, "answerBody", {
    label: "Answer",
    min: 20,
    max: 30000,
    words: true,
  });
  const author = await User.findById(req.userId);
  if (!author) return res.status(401).json({ message: "Log in to continue" });

  const question = await Question.findByIdAndUpdate(
    req.params.id,
    {
      $push: {
        answer: { answerBody, userAnswered: author.name, userId: req.userId },
      },
      $inc: { noOfAnswers: 1 },
    },
    { returnDocument: "after" }
  );
  if (!question) {
    return res.status(404).json({ message: "Question not found" });
  }
  res.status(200).json(question);
};

export const deleteAnswer = async (req, res) => {
  const question = await Question.findById(req.params.id);
  const answer = question?.answer.find(
    ({ _id }) => String(_id) === String(req.body?.answerId)
  );
  if (!answer) return res.status(404).json({ message: "Answer not found" });
  if (answer.userId !== req.userId) {
    return res
      .status(403)
      .json({ message: "You can only delete your own answers" });
  }

  await Question.updateOne(
    { _id: question._id, "answer._id": answer._id },
    { $pull: { answer: { _id: answer._id } }, $inc: { noOfAnswers: -1 } }
  );
  res.status(200).json({ message: "Answer deleted" });
};
