import createApp from "./app";
import config from "@config/env";
import { connectDatabase } from "@config/database";
import logger from "./utils/logger";

const app = createApp();

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDatabase();

    // Start Express server
    app.listen(config.PORT, () => {
      logger.info(`
╔════════════════════════════════════════╗
║     HireFlow API Server Started        ║
╠════════════════════════════════════════╣
║  Environment: ${config.NODE_ENV.padEnd(24)}║
║  Port: ${String(config.PORT).padEnd(31)}║
║  CORS Origin: ${config.CORS_ORIGIN.padEnd(24)}║
╚════════════════════════════════════════╝
      `);
    });
  } catch (error) {
    logger.error(`Failed to start server: ${error}`);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
  process.exit(1);
});

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  logger.error(`Uncaught Exception: ${error}`);
  process.exit(1);
});

startServer();
