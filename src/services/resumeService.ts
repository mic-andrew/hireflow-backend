// Resume Service

import { Types } from "mongoose";
import IResume from "../types/ResumeType";
import { Resume } from "@models/index";
import { AppError } from "@middleware/errorHandler";

interface CreateResumeInput {
  createdBy: Types.ObjectId;
  prompt: Types.ObjectId;
  resumeContent: string;
}

const createResume = async (resume: CreateResumeInput): Promise<IResume> => {
  return Resume.create(resume);
};

const findResumeById = async (id: string): Promise<IResume | null> => {
  if (!Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid resume id", 400);
  }
  return Resume.findById(id).populate("createdBy", "firstName lastName email");
};

interface ResumeQueryOptions {
  limit?: number;
  skip?: number;
}

const findResumesByUserId = async (
  userId: string,
  options: ResumeQueryOptions = {},
): Promise<IResume[]> => {
  if (!Types.ObjectId.isValid(userId)) {
    throw new AppError("Invalid user id", 400);
  }

  const { limit = 20, skip = 0 } = options;

  return Resume.find({ createdBy: userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
};

export { createResume, findResumeById, findResumesByUserId };