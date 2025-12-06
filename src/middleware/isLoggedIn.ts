// Is Logged In Middleware

import { Request, Response, NextFunction } from "express";
import { AppError } from "./errorHandler";

const isLoggedIn = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user) {
    throw new AppError("Unauthorized", 401);
  }
  next();
};

export { isLoggedIn };
