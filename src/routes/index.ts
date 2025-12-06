import { Router } from "express";
import authRoutes from "../modules/auth/authRoutes";
import userRoutes from "../modules/user/userRoutes";
import resumeRoutes from "../modules/resume/resumeRoutes";
import aiRoutes from "../modules/ai/aiRoutes";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/resumes", resumeRoutes);
router.use("/ai", aiRoutes);

export default router;
