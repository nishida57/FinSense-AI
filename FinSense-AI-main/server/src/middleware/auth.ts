import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { HttpError } from "../utils/http";

/**
 * Extended Request interface with optional userId attached by auth middleware.
 * Added by the protect middleware when JWT token is valid.
 */
export interface AuthRequest extends Request {
  userId?: string;
}

/**
 * Middleware to validate JWT token and protect routes.
 * Extracts Bearer token from Authorization header, verifies it, and attaches userId to request.
 * Expected Authorization header format: "Bearer <token>"
 * JWT_SECRET falls back to "dev_secret" if environment variable is not set.
 * @throws HttpError 401 if token is missing, invalid, or expired
 */
export const protect = (req: AuthRequest, _res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.startsWith("Bearer ") ? req.headers.authorization.split(" ")[1] : undefined;
  if (!token) return next(new HttpError(401, "Authentication token is required"));

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev_secret") as { id: string };
    req.userId = decoded.id;
    next();
  } catch {
    next(new HttpError(401, "Invalid or expired token"));
  }
};

