import { Request, Response } from 'express';
import { ApiResponse } from '../types/index';
import * as aiService from '@services/aiService';

const suggestSkills = async (req: Request, res: Response): Promise<void> => {
  const { currentRole } = req.body;

  const result = await aiService.suggestSkillsForRole(currentRole);

  const response: ApiResponse = {
    success: true,
    data: result,
    message: 'Skills suggested successfully',
  };

  res.status(200).json(response);
};

export { suggestSkills };


