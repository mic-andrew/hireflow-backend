// Resume Service

import IResume from '../types/ResumeType';
import { Resume } from '../models';

const createResume = async (resume: IResume) => {
  return await Resume.create(resume);
};

const findResumeById = async (id: string) => {
  return await Resume.findById(id);
};

const findResumesByUserId = async (userId: string) => {
  return await Resume.find({ userId });
};

export { createResume, findResumeById, findResumesByUserId };