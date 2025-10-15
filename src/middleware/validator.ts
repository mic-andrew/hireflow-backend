import { Request, Response, NextFunction } from "express";
import { Schema } from "joi";
import { AppError } from "./errorHandler";

type ValidationType = "body" | "query" | "params";

const validate = (schema: Schema, type: ValidationType = "body") => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const dataToValidate = req[type];

    const { error, value } = schema.validate(dataToValidate, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");
      throw new AppError(errorMessage, 400);
    }

    // Replace request data with validated data
    req[type] = value;
    next();
  };
};

export { validate };
