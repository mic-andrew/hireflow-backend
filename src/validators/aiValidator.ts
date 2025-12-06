import Joi from 'joi';

const suggestSkillsSchema = Joi.object({
  currentRole: Joi.string().required().min(2).max(100).messages({
    'any.required': 'Current role is required',
    'string.min': 'Role must be at least 2 characters',
    'string.max': 'Role cannot exceed 100 characters',
  }),
});

export { suggestSkillsSchema };


