import mongoose from "mongoose";

// For router.param: answers 404 instead of failing on a malformed id.
const validateId = (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({ message: "Not found" });
  }
  next();
};

export default validateId;
