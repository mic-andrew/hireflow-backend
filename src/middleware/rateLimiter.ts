import rateLimit from "express-rate-limit";
import config from "@config/env";

const createRateLimiter = (windowMs?: number, max?: number) => {
  return rateLimit({
    windowMs: windowMs || config.RATE_LIMIT_WINDOW_MS,
    max: max || config.RATE_LIMIT_MAX_REQUESTS,
    message: {
      success: false,
      error: "Too many requests from this IP, please try again later.",
    },
    standardHeaders: true,
    legacyHeaders: false,
  });
};

// Default rate limiter
const defaultRateLimiter = createRateLimiter();

// Strict rate limiter for sensitive endpoints (e.g., auth)
const strictRateLimiter = createRateLimiter(900000, 10); // 10 requests per 15 minutes

export { defaultRateLimiter, strictRateLimiter, createRateLimiter };
