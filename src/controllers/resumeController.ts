import { Request, Response } from "express";
import { Types } from "mongoose";
import { ApiResponse, ResumeListResponse } from "../types/index";
import { AppError } from "@middleware/errorHandler";
import openAIClient from "@clients/OpenAIClient";
import { createPrompt } from "@services/promptService";
import { createResume, findResumesByUserId } from "@services/resumeService";
import logger from "@utils/logger";
import * as userService from "../services/userService";
import IUser from "../types/userType";

const generateResume = async (req: Request, res: Response): Promise<void> => {
  const user = req?.user?.userId as Types.ObjectId;
  const { jobDescription } = req.body

  const userProfile = await userService.getUserById(user ?? "");

  const prompt = await createPrompt({
    prompt: jobDescription,
    createdBy: user ?? "",
  });

  let resumeContent: string = "";

  try {
    resumeContent = await openAIClient.generateResume(jobDescription, userProfile as IUser);
  } catch (error) {
    logger.error(`Resume generation failed: ${error instanceof Error ? error.message : String(error)}`);
  }


  const resume = await createResume({
    createdBy: user,
    prompt: prompt._id,
    resumeContent,
  });

  const response: ApiResponse<{ resumeId: string; promptId: string; resumeContent: string }> = {
    success: true,
    data: {
      resumeId: resume._id.toString(),
      promptId: prompt._id.toString(),
      resumeContent,
    },
    message: "Resume generated successfully",
  };

  res.status(201).json(response);
};

const listResumes = async (req: Request, res: Response): Promise<void> => {
  const user = req.user;

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  const resumes = await findResumesByUserId(user.userId, { limit: 20, skip: 0 });

  const response: ApiResponse<ResumeListResponse> = {
    success: true,
    data: resumes.map((resume) => ({
      id: resume._id.toString(),
      prompt:
        resume.prompt instanceof Types.ObjectId
          ? resume.prompt.toString()
          : typeof resume.prompt === "object" && resume.prompt !== null && "toString" in resume.prompt
          ? (resume.prompt as Types.ObjectId).toString()
          : String(resume.prompt ?? ""),
      resumeContent: resume.resumeContent,
      createdAt: resume.createdAt.toISOString(),
    })),
  };

  res.status(200).json(response);
};



export { generateResume, listResumes };

