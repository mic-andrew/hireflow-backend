import User from "../types/userType";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema<User>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isBusinessAccount: { type: Boolean, required: true, default: false },
    isOnboarded: { type: Boolean, required: true, default: false },
    googleId: { type: String, required: false },
    linkedinId: { type: String, required: false },
    isEmailVerified: { type: Boolean, required: true, default: false },
    lastLogin: { type: Date, required: true, default: Date.now },
  },
  {
    timestamps: true,
  },
);

export default userSchema;
