import { Router } from 'express';
import * as aiController from '@controllers/aiController';
import { validate } from '@middleware/validator';
import { asyncHandler } from '@middleware/errorHandler';
import { authenticate } from '@middleware/auth';
import { suggestSkillsSchema } from '@validators/aiValidator';

const router = Router();

router.use(authenticate);

router.post(
  '/suggest-skills',
  validate(suggestSkillsSchema, 'body'),
  asyncHandler(aiController.suggestSkills)
);

export default router;


