import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import IUser from '../types/userType';

const userSchema = new mongoose.Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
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
  },
  {
    timestamps: true,
  },
);

// Indexes for optimization
userSchema.index({ email: 1 }); // Email lookups (login, registration)
userSchema.index({ googleId: 1 }, { sparse: true }); // Google OAuth lookups
userSchema.index({ linkedinId: 1 }, { sparse: true }); // LinkedIn OAuth lookups
userSchema.index({ resetPasswordToken: 1 }, { sparse: true }); // Password reset lookups
userSchema.index({ createdAt: -1 }); // Sorting by registration date
userSchema.index({ lastLogin: -1 }); // Sorting by activity

// Compound indexes for common queries
userSchema.index({ isBusinessAccount: 1, createdAt: -1 }); // Filter business accounts
userSchema.index({ isEmailVerified: 1, isOnboarded: 1 }); // User onboarding status

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

const UserModel = mongoose.model<IUser>('User', userSchema);

export default UserModel;
