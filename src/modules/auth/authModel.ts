import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import IUser from "../../types/userType";

const Users = new mongoose.Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },
    password: { type: String, required: true, select: false },
    isBusinessAccount: { type: Boolean, default: false },
    isOnboarded: { type: Boolean, default: false },
    googleId: { type: String },
    linkedinId: { type: String },
    isEmailVerified: { type: Boolean, default: false },
    lastLogin: { type: Date, default: Date.now },
    resetPasswordToken: { type: String },
    resetPasswordExpires: { type: Date },
    onboardingData: {
      currentRole: { type: String },
      industry: { type: String },
      skills: [{ type: String }],
      experienceLevel: { type: String },
      jobSearchStatus: { type: String },
      preferredWorkType: { type: String },
    },
  },
  {
    timestamps: true,
  },
);

// Indexes for optimization
Users.index({ email: 1 }); // Email lookups (login, registration)
Users.index({ googleId: 1 }, { sparse: true }); // Google OAuth lookups
Users.index({ linkedinId: 1 }, { sparse: true }); // LinkedIn OAuth lookups
Users.index({ resetPasswordToken: 1 }, { sparse: true }); // Password reset lookups
Users.index({ createdAt: -1 }); // Sorting by registration date
Users.index({ lastLogin: -1 }); // Sorting by activity

// Compound indexes for common queries
Users.index({ isBusinessAccount: 1, createdAt: -1 }); // Filter business accounts
Users.index({ isEmailVerified: 1, isOnboarded: 1 }); // User onboarding status

// Hash password before saving
Users.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare passwords
Users.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

export default Users;
