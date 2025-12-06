import { Router } from "express";
import * as userController from "./userController";
import { validate } from "../../middleware/validator";
import { asyncHandler } from "../../middleware/errorHandler";
import { authenticate } from "../../middleware/auth";
import {
  updateUserSchema,
  getUsersQuerySchema,
  userIdParamSchema,
  completeOnboardingSchema,
} from "./userValidator";

const router = Router();

router.use(authenticate);

router.get(
  "/",
  validate(getUsersQuerySchema, "query"),
  asyncHandler(userController.getUsers),
);

router.get(
  "/:id",
  validate(userIdParamSchema, "params"),
  asyncHandler(userController.getUserById),
);

router.patch(
  "/:id",
  validate(userIdParamSchema, "params"),
  validate(updateUserSchema, "body"),
  asyncHandler(userController.updateUser),
);

router.delete(
  "/:id",
  validate(userIdParamSchema, "params"),
  asyncHandler(userController.deleteUser),
);

router.post(
  "/complete-onboarding",
  validate(completeOnboardingSchema, "body"),
  asyncHandler(userController.completeOnboarding),
);

export default router;

