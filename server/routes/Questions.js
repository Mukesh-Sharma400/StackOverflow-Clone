import express from "express";
import {
  AskQuestion,
  getAllQuestions,
  deleteQuestion,
  voteQuestion,
} from "../controllers/Questions.js";
import auth from "../middleware/auth.js";
import postLimit from "../middleware/postLimit.js";
import validateId from "../middleware/validateId.js";

const router = express.Router();

router.param("id", validateId);

router.get("/get", getAllQuestions);
router.post("/Ask", auth, postLimit(5, "questions"), AskQuestion);
router.patch("/vote/:id", auth, voteQuestion);
router.delete("/delete/:id", auth, deleteQuestion);

export default router;
