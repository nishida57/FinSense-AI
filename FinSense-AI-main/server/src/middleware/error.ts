import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/http";

/**
 * 404 Not Found middleware.
 * Called for routes that don't exist.
 * Throws 404 error for Express error handler middleware.
 */
export const notFound = (req: Request, _res: Response, next: NextFunction) => {
  next(new HttpError(404, `Route not found: ${req.originalUrl}`));
};

/**
 * Global error handler middleware.
 * Catches all errors thrown or passed via next(error).
 * Stack traces included in development, omitted in production for security.
 * Response format: { message, stack? }
 * @example Error response in dev: { message: "User not found", stack: "Error: User not found\n  at..." }
 * @example Error response in prod: { message: "User not found" }
 */
export const errorHandler = (err: Error | HttpError, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = "statusCode" in err ? err.statusCode : 500;
  res.status(statusCode).json({
    message: err.message || "Something went wrong",
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack
  });
};

