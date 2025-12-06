import Joi from "joi";

const updateUserSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).messages({
    "string.min": "First name must be at least 2 characters long",
    "string.max": "First name cannot exceed 50 characters",
  }),
  lastName: Joi.string().min(2).max(50).messages({
    "string.min": "Last name must be at least 2 characters long",
    "string.max": "Last name cannot exceed 50 characters",
  }),
  isOnboarded: Joi.boolean(),
}).min(1);

const getUsersQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().allow("").optional(),
});

const userIdParamSchema = Joi.object({
  id: Joi.string().required().messages({
    "any.required": "User ID is required",
  }),
});

const completeOnboardingSchema = Joi.object({
  currentRole: Joi.string().required().min(2).max(100).messages({
    "any.required": "Current role is required",
    "string.min": "Current role must be at least 2 characters",
    "string.max": "Current role cannot exceed 100 characters",
  }),
  industry: Joi.string().required().min(2).max(100).messages({
    "any.required": "Industry is required",
    "string.min": "Industry must be at least 2 characters",
    "string.max": "Industry cannot exceed 100 characters",
  }),
  skills: Joi.array().items(Joi.string()).min(1).max(20).required().messages({
    "any.required": "At least one skill is required",
    "array.min": "At least one skill is required",
    "array.max": "Maximum 20 skills allowed",
  }),
  experienceLevel: Joi.string()
    .valid("entry", "mid", "senior", "expert")
    .required()
    .messages({
      "any.required": "Experience level is required",
      "any.only": "Experience level must be one of: entry, mid, senior, expert",
    }),
  jobSearchStatus: Joi.string()
    .valid(
      "actively_looking",
      "open_to_opportunities",
      "passive",
      "not_looking",
    )
    .required()
    .messages({
      "any.required": "Job search status is required",
      "any.only":
        "Job search status must be one of: actively_looking, open_to_opportunities, passive, not_looking",
    }),
  preferredWorkType: Joi.string()
    .valid("remote", "hybrid", "onsite", "flexible")
    .required()
    .messages({
      "any.required": "Preferred work type is required",
      "any.only":
        "Preferred work type must be one of: remote, hybrid, onsite, flexible",
    }),
});

export {
  updateUserSchema,
  getUsersQuerySchema,
  userIdParamSchema,
  completeOnboardingSchema,
};
