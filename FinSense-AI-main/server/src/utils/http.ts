import { NextFunction, Request, Response } from "express";

/**
 * Custom HTTP error class for API responses.
 * Includes HTTP status code and error message.
 * Used throughout controllers to standardize error handling.
 * @example
 * throw new HttpError(400, "Invalid request");
 * throw new HttpError(404, "Resource not found");
 */
export class HttpError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

/**
 * Wraps async route handlers to catch errors and pass them to Express error middleware.
 * Eliminates the need for try-catch blocks in async handlers.
 * @param fn - Async route handler function
 * @returns Express middleware that catches and forwards errors
 * @example
 * router.get('/users/:id', asyncHandler(async (req, res) => {
 *   const user = await User.findById(req.params.id);
 *   res.json(user);
 * }));
 */
export const asyncHandler =
  (fn: (req: any, res: Response, next: NextFunction) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };

