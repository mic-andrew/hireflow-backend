import UserModel from '../models/User';
import { AppError } from '@middleware/errorHandler';
import {
  generateAccessToken,
  generateRefreshToken,
  generatePasswordResetToken,
} from '../utils/jwt';
import crypto from 'crypto';

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  isBusinessAccount?: boolean;
}

interface LoginData {
  email: string;
  password: string;
}

interface AuthResponse {
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    isBusinessAccount: boolean;
    isOnboarded: boolean;
    isEmailVerified: boolean;
  };
  token: string;
  refreshToken: string;
}

const register = async (userData: RegisterData): Promise<AuthResponse> => {
  // Check if user already exists
  const existingUser = await UserModel.findOne({ email: userData.email });
  if (existingUser) {
    throw new AppError('User with this email already exists', 409);
  }

  // Create new user
  const user = await UserModel.create({
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    password: userData.password,
    isBusinessAccount: userData.isBusinessAccount || false,
  });

  // Generate tokens
  const tokenPayload = {
    userId: user._id.toString(),
    email: user.email,
  };

  const token = generateAccessToken(tokenPayload);
  const refreshToken = generateRefreshToken(tokenPayload);

  // Return user data (without password)
  return {
    user: {
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isBusinessAccount: user.isBusinessAccount,
      isOnboarded: user.isOnboarded,
      isEmailVerified: user.isEmailVerified,
    },
    token,
    refreshToken,
  };
};

const login = async (credentials: LoginData): Promise<AuthResponse> => {
  // Find user with password field
  const user = await UserModel.findOne({ email: credentials.email }).select('+password');

  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  // Check password
  const isPasswordValid = await user.comparePassword(credentials.password);
  if (!isPasswordValid) {
    throw new AppError('Invalid email or password', 401);
  }

  // Update last login
  user.lastLogin = new Date();
  await user.save();

  // Generate tokens
  const tokenPayload = {
    userId: user._id.toString(),
    email: user.email,
  };

  const token = generateAccessToken(tokenPayload);
  const refreshToken = generateRefreshToken(tokenPayload);

  return {
    user: {
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isBusinessAccount: user.isBusinessAccount,
      isOnboarded: user.isOnboarded,
      isEmailVerified: user.isEmailVerified,
    },
    token,
    refreshToken,
  };
};

const forgotPassword = async (email: string): Promise<string> => {
  const user = await UserModel.findOne({ email });

  if (!user) {
    // Don't reveal if user exists or not
    return 'If an account with that email exists, a password reset link has been sent';
  }

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
  await user.save();

  // In production, send email with reset link
  // TODO: Implement email service
  // For development, log the token
  if (process.env.NODE_ENV === 'development') {
    const logger = require('../utils/logger').default;
    logger.debug(`Password reset token for ${user.email}: ${resetToken}`);
  }

  return 'If an account with that email exists, a password reset link has been sent';
};

const resetPassword = async (token: string, newPassword: string): Promise<string> => {
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await UserModel.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    throw new AppError('Invalid or expired reset token', 400);
  }

  // Update password
  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  return 'Password has been reset successfully';
};

const getCurrentUser = async (userId: string) => {
  const user = await UserModel.findById(userId);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  return {
    id: user._id.toString(),
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    isBusinessAccount: user.isBusinessAccount,
    isOnboarded: user.isOnboarded,
    isEmailVerified: user.isEmailVerified,
    lastLogin: user.lastLogin,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export { register, login, forgotPassword, resetPassword, getCurrentUser };
