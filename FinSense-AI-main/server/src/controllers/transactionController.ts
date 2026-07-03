import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Transaction } from "../models/Transaction";
import { calculateRiskScore, categorizeExpense } from "../services/aiService";
import { asyncHandler, HttpError } from "../utils/http";

export const listTransactions = asyncHandler(async (req: AuthRequest, res: Response) => {
  res.json(await Transaction.find({ userId: req.userId }).sort({ date: -1 }));
});

export const getTransaction = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = await Transaction.findOne({ _id: req.params.id, userId: req.userId });
  if (!item) throw new HttpError(404, "Transaction not found");
  res.json(item);
});

export const createTransaction = asyncHandler(async (req: AuthRequest, res: Response) => {
  const known = await Transaction.distinct("merchant", { userId: req.userId });
  const category = req.body.category || categorizeExpense(req.body.merchant);
  const date = req.body.date ? new Date(req.body.date) : new Date();
  const risk = calculateRiskScore({ amount: Number(req.body.amount), merchant: req.body.merchant, category, date }, known);
  const item = await Transaction.create({ ...req.body, userId: req.userId, category, date, riskScore: risk.riskScore, isSuspicious: risk.riskScore > 70 });
  res.status(201).json(item);
});

export const updateTransaction = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = await Transaction.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, req.body, { new: true, runValidators: true });
  if (!item) throw new HttpError(404, "Transaction not found");
  res.json(item);
});

export const deleteTransaction = asyncHandler(async (req: AuthRequest, res: Response) => {
  const item = await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!item) throw new HttpError(404, "Transaction not found");
  res.status(204).send();
});

