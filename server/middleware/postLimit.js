import { rateLimit } from "express-rate-limit";

/** Limits how many posts one member can make in an hour. Goes after auth. */
const postLimit = (limit, what) =>
  rateLimit({
    windowMs: 60 * 60 * 1000,
    limit,
    keyGenerator: (req) => req.userId,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      message: `You can post ${limit} ${what} an hour. Please try again later.`,
    },
  });

export default postLimit;
