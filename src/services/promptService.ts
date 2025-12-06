// Prompt Service

import { Types } from "mongoose";
import IPrompt from "../types/PromptType";
import { Prompt } from "@models/index";

const createPrompt = async (prompt: Partial<IPrompt>): Promise<IPrompt> => {
  return Prompt.create(prompt);
};

const findPromptById = async (id: string): Promise<IPrompt | null> => {
  if (!Types.ObjectId.isValid(id)) {
    return null;
  }
  return Prompt.findById(id);
};

const findPromptsByUserId = async (userId: string): Promise<IPrompt[]> => {
  if (!Types.ObjectId.isValid(userId)) {
    return [];
  }
  return Prompt.find({ createdBy: userId, isDeleted: false }).sort({
    createdAt: -1,
  });
};

const markPromptDeleted = async (id: string): Promise<IPrompt | null> => {
  if (!Types.ObjectId.isValid(id)) {
    return null;
  }
  return Prompt.findByIdAndUpdate(
    id,
    { isDeleted: true, DeletedAt: new Date() },
    { new: true },
  );
};

export { createPrompt, findPromptById, findPromptsByUserId, markPromptDeleted };
