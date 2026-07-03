import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { User } from "../models/User";
import { asyncHandler, HttpError } from "../utils/http";

export const getProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.userId);
  if (!user) throw new HttpError(404, "User not found");
  res.json(user);
});
export const updateProfile = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { name, monthlyIncome, monthlyBudget, currency } = req.body;
  const user = await User.findByIdAndUpdate(req.userId, { name, monthlyIncome, monthlyBudget, currency }, { new: true, runValidators: true });
  if (!user) throw new HttpError(404, "User not found");
  res.json(user);
});

