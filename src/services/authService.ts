import { AppError } from "@middleware/errorHandler";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt";
import crypto from "crypto";
import logger from "../utils/logger";
import { User } from "models";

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

const register = async (userData: RegisterData) => {
  // Check if user already exists
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) {
    // If email exists but not verified, allow re-registration (regenerate OTP)
    if (!existingUser.isEmailVerified) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      existingUser.resetPasswordToken = otp;
      existingUser.resetPasswordExpires = new Date(Date.now() + 600000);
      await existingUser.save();

      if (process.env.NODE_ENV === "development") {
        logger.debug(
          `Regenerated OTP for unverified user ${existingUser.email}: ${otp}`,
        );
      }

      return {
        user: {
          id: existingUser._id.toString(),
          firstName: existingUser.firstName,
          lastName: existingUser.lastName,
          email: existingUser.email,
          isBusinessAccount: existingUser.isBusinessAccount,
          isEmailVerified: existingUser.isEmailVerified,
        },
        requiresVerification: true,
      };
    }

    throw new AppError("An account with this email already exists", 409);
  }

  // Create new user
  const user = await User.create({
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    password: userData.password,
    isBusinessAccount: userData.isBusinessAccount || false,
  });

  // Generate OTP (6 digits)
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  // Store OTP in user document (expires in 10 minutes)
  user.resetPasswordToken = otp; // Reusing this field for OTP
  user.resetPasswordExpires = new Date(Date.now() + 600000); // 10 minutes
  await user.save();

  // TODO: Send OTP via email
  // For development, log it
  if (process.env.NODE_ENV === "development") {
    logger.debug(`Email verification OTP for ${user.email}: ${otp}`);
  }

  // Return user data WITHOUT tokens (only after OTP verification)
  return {
    user: {
      id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isBusinessAccount: user.isBusinessAccount,
      isEmailVerified: user.isEmailVerified,
    },
    requiresVerification: true,
  };
};

const login = async (credentials: LoginData): Promise<AuthResponse> => {
  // Find user with password field
  const user = await User.findOne({ email: credentials.email }).select(
    "+password",
  );

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  // Check password
  const isPasswordValid = await user.comparePassword(credentials.password);
  if (!isPasswordValid) {
    throw new AppError("Invalid email or password", 401);
  }

  // Check if email is verified
  if (!user.isEmailVerified) {
    throw new AppError("EMAIL_NOT_VERIFIED", 403);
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
  const user = await User.findOne({ email });

  if (!user) {
    // Don't reveal if user exists or not
    return "If an account with that email exists, a password reset link has been sent";
  }

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
  await user.save();

  // In production, send email with reset link
  // TODO: Implement email service
  // For development, log the token
  if (process.env.NODE_ENV === "development") {
    logger.debug(`Password reset token for ${user.email}: ${resetToken}`);
  }

  return "If an account with that email exists, a password reset link has been sent";
};

const resetPassword = async (
  token: string,
  newPassword: string,
): Promise<string> => {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    throw new AppError("Invalid or expired reset token", 400);
  }

  // Update password
  user.password = newPassword;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  return "Password has been reset successfully";
};

const getCurrentUser = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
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

const verifyEmail = async (
  email: string,
  otp: string,
): Promise<AuthResponse> => {
  const user = await User.findOne({
    email,
    resetPasswordToken: otp,
    resetPasswordExpires: { $gt: Date.now() },
  }).select("+password");

  if (!user) {
    throw new AppError("Invalid or expired OTP", 400);
  }

  // Mark email as verified
  user.isEmailVerified = true;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  // Now generate tokens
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

const resendOtp = async (email: string): Promise<string> => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (user.isEmailVerified) {
    throw new AppError("Email already verified", 400);
  }

  // Generate new OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.resetPasswordToken = otp;
  user.resetPasswordExpires = new Date(Date.now() + 600000); // 10 minutes
  await user.save();

  // TODO: Send OTP via email
  if (process.env.NODE_ENV === "development") {
    logger.debug(`Resent OTP for ${user.email}: ${otp}`);
  }

  return "OTP has been resent to your email";
};

const googleAuth = async (user: any): Promise<AuthResponse> => {
  user.lastLogin = new Date();
  await user.save();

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

export {
  register,
  login,
  forgotPassword,
  resetPassword,
  getCurrentUser,
  verifyEmail,
  resendOtp,
  googleAuth,
};
