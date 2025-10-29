import { Request, Response } from "express";

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDto {
  email: string;
  name: string;
  password: string;
}

export interface AppRequest extends Request {}
export interface AppResponse extends Response {}

export interface ResumeListItem {
  id: string;
  name: string;
  prompt: string;
  resumeContent: string;
  createdAt: string;
}

export type ResumeListResponse = ResumeListItem[];

export interface DeleteResumesDto {
  resumeIds: string[];
}
