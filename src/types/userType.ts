import { Document } from "mongoose";

interface OnboardingData {
  currentRole: string;
  industry: string;
  skills: string[];
  experienceLevel: string;
  jobSearchStatus: string;
  preferredWorkType: string;
}

interface IUser extends Document {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  isBusinessAccount: boolean;
  isOnboarded: boolean;
  googleId?: string;
  linkedinId?: string;
  isEmailVerified: boolean;
  lastLogin: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  onboardingData?: OnboardingData;
  createdAt: Date;
  updatedAt: Date;
}

export type { OnboardingData };

export default IUser;
