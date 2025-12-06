import { Request, Response } from "express";
import { Types } from "mongoose";
import {
  ApiResponse,
  ResumeListResponse,
  PaginatedResponse,
} from "../../types/index";
import { AppError } from "../../middleware/errorHandler";
import * as resumeService from "./resumeService";

const generateResume = async (req: Request, res: Response): Promise<void> => {
  const userId = req?.user?.userId as unknown as Types.ObjectId;
  const { jobDescription } = req.body;

  if (!userId) {
    throw new AppError("Unauthorized", 401);
  }

  const resume = await resumeService.generateResumeWithAI(
    jobDescription,
    userId,
  );

  const response: ApiResponse<{
    resumeId: string;
    name: string;
    resumeContent: string;
  }> = {
    success: true,
    data: {
      resumeId: resume._id.toString(),
      name: resume.name,
      resumeContent: resume.resumeContent,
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

  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const skip = (page - 1) * limit;

  const { resumes, total, totalPages } =
    await resumeService.findResumesByUserId(user.userId, {
      limit,
      skip,
    });

  const response: PaginatedResponse<ResumeListResponse[number]> = {
    success: true,
    data: resumes.map((resume) => ({
      id: resume._id.toString(),
      name: resume.name,
      prompt:
        resume.prompt instanceof Types.ObjectId
          ? resume.prompt.toString()
          : typeof resume.prompt === "object" &&
              resume.prompt !== null &&
              "toString" in resume.prompt
            ? (resume.prompt as Types.ObjectId).toString()
            : String(resume.prompt ?? ""),
      resumeContent: resume.resumeContent,
      createdAt: resume.createdAt.toISOString(),
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  };

  res.status(200).json(response);
};

const deleteResume = async (req: Request, res: Response): Promise<void> => {
  const user = req.user;
  const { id } = req.params;

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  await resumeService.deleteResumeById(id, user.userId);

  const response: ApiResponse<void> = {
    success: true,
    message: "Resume deleted successfully",
  };

  res.status(200).json(response);
};

const getResumeById = async (req: Request, res: Response): Promise<void> => {
  const user = req.user;
  const { id } = req.params;

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  const resume = await resumeService.findResumeById(id);

  if (!resume) {
    throw new AppError("Resume not found", 404);
  }

  if (resume.createdBy.toString() !== user.userId) {
    throw new AppError("Unauthorized to access this resume", 403);
  }

  const response: ApiResponse<ResumeListResponse[number]> = {
    success: true,
    data: {
      id: resume._id.toString(),
      name: resume.name,
      prompt:
        resume.prompt instanceof Types.ObjectId
          ? resume.prompt.toString()
          : typeof resume.prompt === "object" &&
              resume.prompt !== null &&
              "toString" in resume.prompt
            ? (resume.prompt as Types.ObjectId).toString()
            : String(resume.prompt ?? ""),
      resumeContent: resume.resumeContent,
      createdAt: resume.createdAt.toISOString(),
    },
  };

  res.status(200).json(response);
};

const updateResume = async (req: Request, res: Response): Promise<void> => {
  const user = req.user;
  const { id } = req.params;
  const { name, resumeContent } = req.body;

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  const resume = await resumeService.updateResumeById(id, user.userId, {
    name,
    resumeContent,
  });

  const response: ApiResponse<ResumeListResponse[number]> = {
    success: true,
    data: {
      id: resume._id.toString(),
      name: resume.name,
      prompt:
        resume.prompt instanceof Types.ObjectId
          ? resume.prompt.toString()
          : typeof resume.prompt === "object" &&
              resume.prompt !== null &&
              "toString" in resume.prompt
            ? (resume.prompt as Types.ObjectId).toString()
            : String(resume.prompt ?? ""),
      resumeContent: resume.resumeContent,
      createdAt: resume.createdAt.toISOString(),
    },
    message: "Resume updated successfully",
  };

  res.status(200).json(response);
};

const bulkDeleteResumes = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const user = req.user;
  const { resumeIds } = req.body;

  if (!user) {
    throw new AppError("Unauthorized", 401);
  }

  if (!Array.isArray(resumeIds) || resumeIds.length === 0) {
    throw new AppError("resumeIds must be a non-empty array", 400);
  }

  const deletedCount = await resumeService.deleteResumesByIds(
    resumeIds,
    user.userId,
  );

  const response: ApiResponse<{ deletedCount: number }> = {
    success: true,
    data: { deletedCount },
    message: `${deletedCount} resume(s) deleted successfully`,
  };

  res.status(200).json(response);
};

export {
  generateResume,
  listResumes,
  getResumeById,
  updateResume,
  deleteResume,
  bulkDeleteResumes,
};

