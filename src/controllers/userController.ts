import { Request, Response } from "express";
import { ApiResponse, PaginatedResponse } from "../types/index";
import * as userService from "@services/userService";

const getUsers = async (req: Request, res: Response): Promise<void> => {
  const { page, limit, search } = req.query;

  const result = await userService.getAllUsers({
    page: Number(page) || 1,
    limit: Number(limit) || 10,
    search: search as string,
  });

  const response: PaginatedResponse<any> = {
    success: true,
    ...result,
  };

  res.status(200).json(response);
};

const getUserById = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  const user = await userService.getUserById(id);

  const response: ApiResponse = {
    success: true,
    data: user,
  };

  res.status(200).json(response);
};

const updateUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const userData = req.body;

  const user = await userService.updateUser(id, userData);

  const response: ApiResponse = {
    success: true,
    data: user,
    message: "User updated successfully",
  };

  res.status(200).json(response);
};

const deleteUser = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;

  await userService.deleteUser(id);

  const response: ApiResponse = {
    success: true,
    message: "User deleted successfully",
  };

  res.status(200).json(response);
};

const completeOnboarding = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const userId = (req as any).user.userId;
  const onboardingData = req.body;

  const user = await userService.completeOnboarding(userId, onboardingData);

  const response: ApiResponse = {
    success: true,
    data: user,
    message: "Onboarding completed successfully",
  };

  res.status(200).json(response);
};

export { getUsers, getUserById, updateUser, deleteUser, completeOnboarding };
