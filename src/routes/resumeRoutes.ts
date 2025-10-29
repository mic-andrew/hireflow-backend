import { Router } from "express";
import { asyncHandler } from "@middleware/errorHandler";
import { authenticate } from "@middleware/auth";
import * as resumeController from "@controllers/resumeController";
import { isLoggedIn } from "@middleware/isLoggedIn";

const router = Router();

router.use(authenticate);

// Generate a new resume
router.post(
  "/generate",
  isLoggedIn,
  asyncHandler(resumeController.generateResume),
);

// List all resumes (with pagination)
router.get(
  "/",
  isLoggedIn,
  asyncHandler(resumeController.listResumes),
);

// Get a single resume by ID
router.get(
  "/:id",
  isLoggedIn,
  asyncHandler(resumeController.getResumeById),
);

// Update a resume
router.patch(
  "/:id",
  isLoggedIn,
  asyncHandler(resumeController.updateResume),
);

// Delete a single resume
router.delete(
  "/:id",
  isLoggedIn,
  asyncHandler(resumeController.deleteResume),
);

// Bulk delete resumes
router.post(
  "/bulk-delete",
  isLoggedIn,
  asyncHandler(resumeController.bulkDeleteResumes),
);

export default router;

