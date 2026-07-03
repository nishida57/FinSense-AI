import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Goal } from "../models/Goal";
import { asyncHandler, HttpError } from "../utils/http";

export const listGoals = asyncHandler(async (req: AuthRequest, res: Response) => res.json(await Goal.find({ userId: req.userId }).sort({ deadline: 1 })));
export const createGoal = asyncHandler(async (req: AuthRequest, res: Response) => res.status(201).json(await Goal.create({ ...req.body, userId: req.userId })));
export const updateGoal = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = await Goal.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, req.body, { new: true, runValidators: true });
  if (!item) throw new HttpError(404, "Goal not found");
  res.json(item);
});
export const deleteGoal = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = await Goal.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!item) throw new HttpError(404, "Goal not found");
  res.status(204).send();
});

