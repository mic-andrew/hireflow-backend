import UserModel from '../models/User';
import { AppError } from '@middleware/errorHandler';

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
  const total = await UserModel.countDocuments(query);

  // Get paginated users
  const users = await UserModel.find(query)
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

const getUserById = async (id: string) => {
  const user = await UserModel.findById(id).select('-password');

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
  const user = await UserModel.findByIdAndUpdate(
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
  const user = await UserModel.findByIdAndDelete(id);

  if (!user) {
    throw new AppError('User not found', 404);
  }
};

export { getAllUsers, getUserById, updateUser, deleteUser };
