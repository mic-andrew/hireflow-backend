import { Router } from "express";
import * as userController from "@controllers/userController";
import { validate } from "@middleware/validator";
import { asyncHandler } from "@middleware/errorHandler";
import { authenticate } from "@middleware/auth";
import {
  updateUserSchema,
  getUsersQuerySchema,
  userIdParamSchema,
  completeOnboardingSchema,
} from "@validators/userValidator";

const router = Router();

// All user routes require authentication
router.use(authenticate);

// GET /api/users - Get all users with pagination
router.get(
  "/",
  validate(getUsersQuerySchema, "query"),
  asyncHandler(userController.getUsers),
);

// GET /api/users/:id - Get user by ID
router.get(
  "/:id",
  validate(userIdParamSchema, "params"),
  asyncHandler(userController.getUserById),
);

// PATCH /api/users/:id - Update user
router.patch(
  "/:id",
  validate(userIdParamSchema, "params"),
  validate(updateUserSchema, "body"),
  asyncHandler(userController.updateUser),
);

// DELETE /api/users/:id - Delete user
router.delete(
  "/:id",
  validate(userIdParamSchema, "params"),
  asyncHandler(userController.deleteUser),
);

// POST /api/users/complete-onboarding - Complete user onboarding
router.post(
  "/complete-onboarding",
  validate(completeOnboardingSchema, "body"),
  asyncHandler(userController.completeOnboarding),
);

export default router;
