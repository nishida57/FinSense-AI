import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Budget } from "../models/Budget";
import { asyncHandler, HttpError } from "../utils/http";

export const listBudgets = asyncHandler(async (req: AuthRequest, res: Response) => res.json(await Budget.find({ userId: req.userId }).sort({ createdAt: -1 })));
export const createBudget = asyncHandler(async (req: AuthRequest, res: Response) => res.status(201).json(await Budget.create({ ...req.body, userId: req.userId })));
export const updateBudget = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = await Budget.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, req.body, { new: true, runValidators: true });
  if (!item) throw new HttpError(404, "Budget not found");
  res.json(item);
});
export const deleteBudget = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = await Budget.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!item) throw new HttpError(404, "Budget not found");
  res.status(204).send();
});

