import { Router } from 'express';
import * as authController from '@controllers/authController';
import { validate } from '@middleware/validator';
import { asyncHandler } from '@middleware/errorHandler';
import { strictRateLimiter } from '@middleware/rateLimiter';
import { authenticate } from '@middleware/auth';
import passport from '../config/passport';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  verifyOtpSchema,
  resendOtpSchema,
} from '@validators/authValidator';

const router = Router();

// POST /api/auth/register - Register new user
router.post(
  '/register',
  strictRateLimiter,
  validate(registerSchema, 'body'),
  asyncHandler(authController.register),
);

// POST /api/auth/login - Login user
router.post(
  '/login',
  strictRateLimiter,
  validate(loginSchema, 'body'),
  asyncHandler(authController.login),
);

// POST /api/auth/forgot-password - Request password reset
router.post(
  '/forgot-password',
  strictRateLimiter,
  validate(forgotPasswordSchema, 'body'),
  asyncHandler(authController.forgotPassword),
);

// POST /api/auth/reset-password - Reset password with token
router.post(
  '/reset-password',
  strictRateLimiter,
  validate(resetPasswordSchema, 'body'),
  asyncHandler(authController.resetPassword),
);

// POST /api/auth/verify-email - Verify email with OTP
router.post(
  '/verify-email',
  strictRateLimiter,
  validate(verifyOtpSchema, 'body'),
  asyncHandler(authController.verifyEmail),
);

// POST /api/auth/resend-otp - Resend OTP
router.post(
  '/resend-otp',
  strictRateLimiter,
  validate(resendOtpSchema, 'body'),
  asyncHandler(authController.resendOtp),
);

// GET /api/auth/me - Get current user (protected route)
router.get(
  '/me',
  authenticate,
  asyncHandler(authController.getCurrentUser),
);

// POST /api/auth/logout - Logout user
router.post(
  '/logout',
  authenticate,
  asyncHandler(authController.logout),
);

// GET /api/auth/google - Initiate Google OAuth
router.get(
  '/google',
  strictRateLimiter,
  passport.authenticate('google', { scope: ['profile', 'email'] }),
);

// GET /api/auth/google/callback - Google OAuth callback
router.get(
  '/google-callback',
  passport.authenticate('google', { session: false, failureRedirect: '/login' }),
  asyncHandler(authController.googleAuthCallback),
);

export default router;
