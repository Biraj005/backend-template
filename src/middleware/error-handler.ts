import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

import { ApiError } from '../utils/api-error';
import { logger } from '../config/logger';

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {

  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = 'Internal server error';
  let errors: unknown = null;

  if (err instanceof ApiError) {
    
    statusCode = err.statusCode;
    message = err.message;
    errors = err.errors;
  } else if (err instanceof ZodError) {

    statusCode = 400;
    message = 'Validation failed';
    errors = err.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
  } else if (err instanceof Error) {
    message =
      process.env.NODE_ENV === 'production'
        ? 'Internal server error'
        : err.message;
  }

  if (statusCode >= 500) {
    logger.error(message, {
      error: err instanceof Error ? err.stack : err,
      method: req.method,
      path: req.originalUrl,
    });
  } else {
    logger.warn(message, {
      statusCode,
      method: req.method,
      path: req.originalUrl,
    });
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};
