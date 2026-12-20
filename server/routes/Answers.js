import express from "express";
import auth from "../middleware/auth.js";
import postLimit from "../middleware/postLimit.js";
import validateId from "../middleware/validateId.js";
import { postAnswer, deleteAnswer } from "../controllers/Answers.js";

const router = express.Router();

router.param("id", validateId);

router.patch("/post/:id", auth, postLimit(20, "answers"), postAnswer);
router.patch("/delete/:id", auth, deleteAnswer);

export default router;
