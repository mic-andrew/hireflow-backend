import { Types } from "mongoose";
import IResume from "../../types/ResumeType";
import IUser from "../../types/userType";
import { Resume } from "../../models/index";
import { AppError } from "../../middleware/errorHandler";
import openAIClient from "../../clients/OpenAIClient";
import logger from "../../utils/logger";
import * as promptService from "./promptService";
import * as userService from "../../modules/user/userService";

interface CreateResumeInput {
  name: string;
  createdBy: Types.ObjectId;
  prompt: Types.ObjectId;
  resumeContent: string;
}

interface ResumeQueryOptions {
  limit?: number;
  skip?: number;
}

interface PaginatedResumes {
  resumes: IResume[];
  total: number;
  page: number;
  totalPages: number;
}

const generateResumeName = (user: IUser): string => {
  const firstName = user.firstName || "Resume";
  const lastName = user.lastName || "";
  const date = new Date();
  const timestamp = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${firstName} ${lastName} - ${timestamp}`.trim();
};

const generateResumeWithAI = async (
  jobDescription: string,
  userId: Types.ObjectId,
): Promise<IResume> => {
  const userProfile = await userService.getUserById(userId.toString());
  if (!userProfile) {
    throw new AppError("User not found", 404);
  }

  const prompt = await promptService.createPrompt({
    prompt: jobDescription,
    createdBy: userId,
  });

  let resumeContent: string = "";
  try {
    resumeContent = await openAIClient.generateResume(
      jobDescription,
      userProfile as IUser,
    );
  } catch (error) {
    logger.error(
      `Resume generation failed: ${error instanceof Error ? error.message : String(error)}`,
    );
    throw new AppError("Failed to generate resume content", 500);
  }

  const resumeName = generateResumeName(userProfile as IUser);

  const resume = await Resume.create({
    name: resumeName,
    createdBy: userId,
    prompt: prompt._id,
    resumeContent,
  });

  return resume;
};

const createResume = async (resume: CreateResumeInput): Promise<IResume> => {
  return Resume.create(resume);
};

const findResumeById = async (id: string): Promise<IResume | null> => {
  if (!Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid resume id", 400);
  }
  return Resume.findById(id);
};

const findResumesByUserId = async (
  userId: string,
  options: ResumeQueryOptions = {},
): Promise<PaginatedResumes> => {
  if (!Types.ObjectId.isValid(userId)) {
    throw new AppError("Invalid user id", 400);
  }

  const { limit = 20, skip = 0 } = options;
  const page = Math.floor(skip / limit) + 1;

  const [resumes, total] = await Promise.all([
    Resume.find({ createdBy: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Resume.countDocuments({ createdBy: userId }),
  ]);

  return {
    resumes,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};

const updateResumeById = async (
  resumeId: string,
  userId: string,
  updates: { name?: string; resumeContent?: string },
): Promise<IResume> => {
  if (!Types.ObjectId.isValid(resumeId)) {
    throw new AppError("Invalid resume id", 400);
  }

  const resume = await Resume.findOne({ _id: resumeId, createdBy: userId });
  if (!resume) {
    throw new AppError("Resume not found or unauthorized", 404);
  }

  if (updates.name !== undefined) {
    resume.name = updates.name;
  }
  if (updates.resumeContent !== undefined) {
    resume.resumeContent = updates.resumeContent;
  }

  await resume.save();
  return resume;
};

const deleteResumeById = async (
  resumeId: string,
  userId: string,
): Promise<void> => {
  if (!Types.ObjectId.isValid(resumeId)) {
    throw new AppError("Invalid resume id", 400);
  }

  const resume = await Resume.findOne({ _id: resumeId, createdBy: userId });
  if (!resume) {
    throw new AppError("Resume not found or unauthorized", 404);
  }

  await Resume.deleteOne({ _id: resumeId });
};

const deleteResumesByIds = async (
  resumeIds: string[],
  userId: string,
): Promise<number> => {
  const invalidIds = resumeIds.filter((id) => !Types.ObjectId.isValid(id));
  if (invalidIds.length > 0) {
    throw new AppError("Invalid resume IDs provided", 400);
  }

  const result = await Resume.deleteMany({
    _id: { $in: resumeIds },
    createdBy: userId,
  });

  return result.deletedCount || 0;
};

export {
  generateResumeWithAI,
  createResume,
  findResumeById,
  findResumesByUserId,
  updateResumeById,
  deleteResumeById,
  deleteResumesByIds,
};

