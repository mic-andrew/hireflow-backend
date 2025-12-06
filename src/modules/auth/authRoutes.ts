import { Router } from "express";
import * as authController from "./authController";
import { validate } from "../../middleware/validator";
import { asyncHandler } from "../../middleware/errorHandler";
import { strictRateLimiter } from "../../middleware/rateLimiter";
import { authenticate } from "../../middleware/auth";
import passport from "../../config/passport";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyOtpSchema,
  resendOtpSchema,
} from "./authValidator";

const router = Router();

router.post(
  "/register",
  strictRateLimiter,
  validate(registerSchema, "body"),
  asyncHandler(authController.register),
);

router.post(
  "/login",
  strictRateLimiter,
  validate(loginSchema, "body"),
  asyncHandler(authController.login),
);

router.post(
  "/forgot-password",
  strictRateLimiter,
  validate(forgotPasswordSchema, "body"),
  asyncHandler(authController.forgotPassword),
);

router.post(
  "/reset-password",
  strictRateLimiter,
  validate(resetPasswordSchema, "body"),
  asyncHandler(authController.resetPassword),
);

router.post(
  "/verify-email",
  strictRateLimiter,
  validate(verifyOtpSchema, "body"),
  asyncHandler(authController.verifyEmail),
);

router.post(
  "/resend-otp",
  strictRateLimiter,
  validate(resendOtpSchema, "body"),
  asyncHandler(authController.resendOtp),
);

router.get("/me", authenticate, asyncHandler(authController.getCurrentUser));

router.post("/logout", authenticate, asyncHandler(authController.logout));

router.get(
  "/google",
  strictRateLimiter,
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

router.get(
  "/google-callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login",
  }),
  asyncHandler(authController.googleAuthCallback),
);

export default router;

