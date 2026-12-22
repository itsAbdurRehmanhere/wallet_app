import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
  // skip during local development — saves a round trip on every request
  if (process.env.NODE_ENV !== "production") return next();

  try {
    // limit each client separately instead of everyone sharing one limit
    const key = req.ip || "anonymous";
    const { success } = await ratelimit.limit(key);

    if (!success) {
      return res.status(429).json({ message: "Too many requests, please try again later" });
    }
    next();
  } catch (error) {
    console.log("Rate limit error", error);
    next(); // if Upstash is down, don't block the app
  }
};

export default rateLimiter;