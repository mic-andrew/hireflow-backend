import { Router } from "express";
import { asyncHandler } from "../../middleware/errorHandler";
import { authenticate } from "../../middleware/auth";
import { isLoggedIn } from "../../middleware/isLoggedIn";
import * as resumeController from "./resumeController";

const router = Router();

router.use(authenticate);

router.post(
  "/generate",
  isLoggedIn,
  asyncHandler(resumeController.generateResume),
);

router.get("/", isLoggedIn, asyncHandler(resumeController.listResumes));

router.get("/:id", isLoggedIn, asyncHandler(resumeController.getResumeById));

router.patch("/:id", isLoggedIn, asyncHandler(resumeController.updateResume));

router.delete("/:id", isLoggedIn, asyncHandler(resumeController.deleteResume));

router.post(
  "/bulk-delete",
  isLoggedIn,
  asyncHandler(resumeController.bulkDeleteResumes),
);

export default router;

