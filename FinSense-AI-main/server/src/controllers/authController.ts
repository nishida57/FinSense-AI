import bcrypt from "bcrypt";
import { Response } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest } from "../middleware/auth";
import { User } from "../models/User";
import { seedDemoData } from "../services/demoData";
import { asyncHandler, HttpError } from "../utils/http";

/**
 * Generates a JWT token for a user ID.
 * Token expires in 7 days.
 * Falls back to "dev_secret" if JWT_SECRET environment variable is not set.
 * @param id - User ID to encode in token
 * @returns Signed JWT token
 */
const tokenFor = (id: string) => jwt.sign({ id }, process.env.JWT_SECRET || "dev_secret", { expiresIn: "7d" });

/**
 * Formats a Mongoose user document into a safe JSON response object.
 * Excludes sensitive fields like password.
 * @param user - Mongoose user document
 * @returns User object with public fields only
 */
const userJson = (user: any) => ({ id: user._id, name: user.name, email: user.email, monthlyIncome: user.monthlyIncome, monthlyBudget: user.monthlyBudget, currency: user.currency });

/**
 * User registration endpoint.
 * Creates new user account, seeds demo data, and returns auth token.
 * @route POST /auth/register
 * @throws HttpError 400 if required fields missing
 * @throws HttpError 409 if email already registered
 */
export const register = asyncHandler(async (req, res: Response) => {
  const { name, email, password, monthlyIncome, monthlyBudget, currency } = req.body;
  if (!name || !email || !password) throw new HttpError(400, "Name, email, and password are required");
  if (await User.findOne({ email })) throw new HttpError(409, "Email is already registered");
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10), monthlyIncome, monthlyBudget, currency });
  await seedDemoData(user.id);
  res.status(201).json({ user: userJson(user), token: tokenFor(user.id) });
});

/**
 * User login endpoint.
 * Authenticates user with email and password, returns auth token.
 * @route POST /auth/login
 * @throws HttpError 401 if credentials invalid
 */
export const login = asyncHandler(async (req, res: Response) => {
  const user = await User.findOne({ email: req.body.email }).select("+password");
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) throw new HttpError(401, "Invalid email or password");
  res.json({ user: userJson(user), token: tokenFor(user.id) });
});

/**
 * Get current user profile.
 * Returns user details for the authenticated user (based on req.userId from auth middleware).
 * @route GET /auth/me
 * @requires AuthRequest with valid userId
 * @throws HttpError 404 if user not found
 */
export const me = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.userId);
  if (!user) throw new HttpError(404, "User not found");
  res.json(userJson(user));
});

