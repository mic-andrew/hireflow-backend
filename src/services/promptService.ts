// Prompt Service

import IPrompt from '../types/PromptType';
import { Prompt } from '../models';

const createPrompt = async (prompt: IPrompt) => {
  return await Prompt.create(prompt);
};

const findPromptById = async (id: string) => {
  return await Prompt.findById(id);
};

const findPromptsByUserId = async (userId: string) => {
  return await Prompt.find({ userId });
};

const updatePrompt = async (id: string, prompt: IPrompt) => {
  return await Prompt.findByIdAndUpdate(id, prompt, { new: true });
};

const deletePrompt = async (id: string) => {
  return await Prompt.findByIdAndUpdate(id, { isDeleted: true, DeletedAt: new Date() }, { new: true });
};

export { createPrompt, findPromptById, findPromptsByUserId, updatePrompt, deletePrompt };