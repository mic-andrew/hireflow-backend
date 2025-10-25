import Joi from "joi";

const generateResumeSchema = Joi.object({
  jobDescription: Joi.string()
    .min(50)
    .max(4000)
    .required()
    .messages({
      "string.empty": "Job description is required",
      "string.min": "Job description must be at least 50 characters",
      "string.max": "Job description cannot exceed 4000 characters",
      "any.required": "Job description is required",
    }),
  userProfile: Joi.string()
    .allow(null, "")
    .max(2000)
    .optional()
    .messages({
      "string.max": "User profile cannot exceed 2000 characters",
    }),
});

export { generateResumeSchema };

