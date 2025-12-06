import jwt from "jsonwebtoken";
import config from "@config/env";

interface TokenPayload {
  userId: string;
  email: string;
}

const generateAccessToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRES_IN,
  } as any);
};

const generateRefreshToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: config.JWT_REFRESH_EXPIRES_IN,
  } as any);
};

const verifyToken = (token: string): TokenPayload => {
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET) as TokenPayload;
    return decoded;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
};

const generatePasswordResetToken = (): string => {
  return jwt.sign({ purpose: "password-reset" }, config.JWT_SECRET, {
    expiresIn: "1h",
  });
};

const generateEmailVerificationToken = (userId: string): string => {
  return jwt.sign(
    { userId, purpose: "email-verification" },
    config.JWT_SECRET,
    {
      expiresIn: "24h",
    },
  );
};

export {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
  generatePasswordResetToken,
  generateEmailVerificationToken,
  TokenPayload,
};
