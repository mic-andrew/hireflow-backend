import { Document } from 'mongoose';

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
  createdAt: Date;
  updatedAt: Date;
}

export default IUser;
