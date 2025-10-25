import { Router } from "express";
import { asyncHandler } from "@middleware/errorHandler";
import { authenticate } from "@middleware/auth";
import * as resumeController from "@controllers/resumeController";
import { isLoggedIn } from "@middleware/isLoggedIn";

const router = Router();

router.use(authenticate);

router.post(
  "/generate",
  isLoggedIn,
  asyncHandler(resumeController.generateResume),
);

router.get(
  "/",
  isLoggedIn,
  asyncHandler(resumeController.listResumes),
);

export default router;

