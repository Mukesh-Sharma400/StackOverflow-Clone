import express from "express";
import { rateLimit } from "express-rate-limit";
import auth from "../middleware/auth.js";
import validateId from "../middleware/validateId.js";
import { login, signup } from "../controllers/auth.js";
import { getAllUsers, updateProfile } from "../controllers/users.js";

const router = express.Router();

router.param("id", validateId);

// Slows down password guessing.
const authLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Try again in 15 minutes." },
});

router.post("/login", authLimit, login);
router.post("/signup", authLimit, signup);
router.get("/getAllUsers", getAllUsers);
router.patch("/update/:id", auth, updateProfile);

export default router;
