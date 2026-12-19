import express from "express";
import cors from "cors";
import helmet from "helmet";

import routes from "./routes";
import { notFound } from "./middleware/not-found";
import { errorHandler } from "./middleware/error-handler";
import { logger } from "./config/logger";

const app = express();

// Security
app.use(helmet());

// CORS
app.use(cors());

// Request parsing
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    logger.http(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start}ms`
    );
  });

  next();
});

// API routes
app.use("/api/v1", routes);

// 404 handler
app.use(notFound);

// Global error handler (must be last)
app.use(errorHandler);

export default app;
