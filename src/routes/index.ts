import { Router } from "express";
import authRoutes from "./authRoutes";
import userRoutes from "./userRoutes";
import resumeRoutes from "./resumeRoutes";
import aiRoutes from "./aiRoutes";

const router = Router();

// Health check endpoint
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// API routes
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/resumes", resumeRoutes);
router.use("/ai", aiRoutes);

export default router;
