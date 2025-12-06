import { Request, Response } from "express";
import { ApiResponse } from "../types/index";
import * as authService from "@services/authService";

const register = async (req: Request, res: Response): Promise<void> => {
  const userData = req.body;

  const result = await authService.register(userData);

  const response: ApiResponse = {
    success: true,
    data: result,
    message: "User registered successfully",
  };

  res.status(201).json(response);
};

const login = async (req: Request, res: Response): Promise<void> => {
  const credentials = req.body;

  const result = await authService.login(credentials);

  const response: ApiResponse = {
    success: true,
    data: result,
    message: "Login successful",
  };

  res.status(200).json(response);
};

const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body;

  const message = await authService.forgotPassword(email);

  const response: ApiResponse = {
    success: true,
    message,
  };

  res.status(200).json(response);
};

const resetPassword = async (req: Request, res: Response): Promise<void> => {
  const { token, password } = req.body;

  const message = await authService.resetPassword(token, password);

  const response: ApiResponse = {
    success: true,
    message,
  };

  res.status(200).json(response);
};

const getCurrentUser = async (req: Request, res: Response): Promise<void> => {
  // User ID will be attached by auth middleware
  const userId = (req as any).user.userId;

  const user = await authService.getCurrentUser(userId);

  const response: ApiResponse = {
    success: true,
    data: user,
  };

  res.status(200).json(response);
};

const logout = async (req: Request, res: Response): Promise<void> => {
  // For JWT, logout is handled client-side by removing the token
  // You could implement token blacklisting here if needed

  const response: ApiResponse = {
    success: true,
    message: "Logout successful",
  };

  res.status(200).json(response);
};

const verifyEmail = async (req: Request, res: Response): Promise<void> => {
  const { email, otp } = req.body;

  const result = await authService.verifyEmail(email, otp);

  const response: ApiResponse = {
    success: true,
    data: result,
    message: "Email verified successfully",
  };

  res.status(200).json(response);
};

const resendOtp = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body;

  const message = await authService.resendOtp(email);

  const response: ApiResponse = {
    success: true,
    message,
  };

  res.status(200).json(response);
};

const googleAuthCallback = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const user = req.user as any;

  if (!user) {
    const errorUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/login?error=authentication_failed`;
    res.redirect(errorUrl);
    return;
  }

  const result = await authService.googleAuth(user);

  const successUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/auth/callback?token=${result.token}&refreshToken=${result.refreshToken}`;
  res.redirect(successUrl);
};

export {
  register,
  login,
  forgotPassword,
  resetPassword,
  getCurrentUser,
  logout,
  verifyEmail,
  resendOtp,
  googleAuthCallback,
};
