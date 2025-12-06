
import { AppError } from '@middleware/errorHandler';
import { User } from 'models';
import { Types } from 'mongoose';

interface GetAllUsersParams {
  page: number;
  limit: number;
  search?: string;
}

interface UpdateUserData {
  firstName?: string;
  lastName?: string;
  isOnboarded?: boolean;
}

interface OnboardingData {
  currentRole: string;
  industry: string;
  skills: string[];
  experienceLevel: string;
  jobSearchStatus: string;
  preferredWorkType: string;
}

const getAllUsers = async (params: GetAllUsersParams) => {
  const { page, limit, search } = params;

  // Build query
  const query: any = {};
  if (search) {
    query.$or = [
      { firstName: { $regex: search, $options: 'i' } },
      { lastName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  // Get total count
  const total = await User.countDocuments(query);

  // Get paginated users
  const users = await User.find(query)
    .select('-password')
    .limit(limit)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });

  return {
    data: users.map((user) => ({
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
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getUserById = async (id: string | Types.ObjectId) => {
  const user = await User.findById(id).select('-password');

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

const updateUser = async (id: string, userData: UpdateUserData) => {
  const user = await User.findByIdAndUpdate(
    id,
    { $set: userData },
    { new: true, runValidators: true },
  ).select('-password');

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

const deleteUser = async (id: string): Promise<void> => {
  const user = await User.findByIdAndDelete(id);

  if (!user) {
    throw new AppError('User not found', 404);
  }
};

const completeOnboarding = async (userId: string, data: OnboardingData) => {
  const user = await User.findByIdAndUpdate(
    userId,
    {
      $set: {
        onboardingData: {
          currentRole: data.currentRole,
          industry: data.industry,
          skills: data.skills,
          experienceLevel: data.experienceLevel,
          jobSearchStatus: data.jobSearchStatus,
          preferredWorkType: data.preferredWorkType,
        },
        isOnboarded: true,
      },
    },
    { new: true, runValidators: true },
  ).select('-password');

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
    onboardingData: user.onboardingData,
    lastLogin: user.lastLogin,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export { getAllUsers, getUserById, updateUser, deleteUser, completeOnboarding };
