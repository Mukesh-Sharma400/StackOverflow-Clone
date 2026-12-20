import User from "../models/auth.js";
import { readTags, readText } from "../utils/input.js";

const PUBLIC_FIELDS = "name about tags joinedOn";

export const getAllUsers = async (req, res) => {
  res.status(200).json(await User.find().select(PUBLIC_FIELDS));
};

export const updateProfile = async (req, res) => {
  if (req.params.id !== req.userId) {
    return res
      .status(403)
      .json({ message: "You can only edit your own profile" });
  }

  const changes = {
    name: readText(req.body, "name", { label: "Name", max: 50 }),
    about: readText(req.body, "about", {
      label: "About",
      max: 2000,
      required: false,
    }),
    tags: readTags(req.body?.tags, { max: 20 }),
  };
  const user = await User.findByIdAndUpdate(req.userId, changes, {
    returnDocument: "after",
  }).select(PUBLIC_FIELDS);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(200).json(user);
};
