import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/auth.js";
import { InputError, readText } from "../utils/input.js";

const session = (user) => ({
  result: {
    _id: user._id,
    name: user.name,
    email: user.email,
    about: user.about,
    tags: user.tags,
    joinedOn: user.joinedOn,
  },
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  }),
});

// Passwords are used exactly as typed, so they skip readText's trimming.
const readPassword = (body) => {
  const password = body?.password;
  if (typeof password !== "string" || !password) {
    throw new InputError("Password is required");
  }
  return password;
};

export const signup = async (req, res) => {
  const name = readText(req.body, "name", { label: "Name", max: 50 });
  const email = readText(req.body, "email", { label: "Email", max: 254 });
  const password = readPassword(req.body);

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    throw new InputError("Enter a valid email address");
  }
  if (password.length < 8 || !/[a-z]/i.test(password) || !/\d/.test(password)) {
    throw new InputError(
      "Password needs at least 8 characters, with a letter and a number"
    );
  }
  // bcrypt ignores everything past 72 bytes.
  if (Buffer.byteLength(password) > 72) {
    throw new InputError("Password is too long");
  }

  const taken = { message: "An account with this email already exists" };
  if (await User.exists({ email })) return res.status(409).json(taken);

  try {
    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12),
    });
    res.status(200).json(session(user));
  } catch (error) {
    if (error.code === 11000) return res.status(409).json(taken);
    throw error;
  }
};

export const login = async (req, res) => {
  const email = readText(req.body, "email", { label: "Email", max: 254 });
  const password = readPassword(req.body);

  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Incorrect email or password" });
  }
  res.status(200).json(session(user));
};
