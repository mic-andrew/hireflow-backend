import express, { Application, Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import passport from "passport";
import config from "@config/env";
import routes from "@routes/index";
import { errorHandler } from "@middleware/errorHandler";
import { defaultRateLimiter } from "@middleware/rateLimiter";
import "./config/passport";

const createApp = (): Application => {
  const app = express();

  // Security middleware
  app.use(helmet());

  // CORS configuration
  app.use(
    cors({
      origin: config.CORS_ORIGIN,
      credentials: true,
    }),
  );

  // Request parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Initialize Passport
  app.use(passport.initialize());

  // Compression
  app.use(compression());

  // Logging
  if (config.NODE_ENV === "development") {
    app.use(morgan("dev"));
  }

  // Rate limiting
  app.use("/api", defaultRateLimiter);

  // API routes
  app.use("/api", routes);

  // 404 handler
  app.use((req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      error: "Route not found",
    });
  });

  // Error handler (must be last)
  app.use(errorHandler);

  return app;
};

export default createApp;
