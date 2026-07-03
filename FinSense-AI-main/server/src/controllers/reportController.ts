import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Transaction } from "../models/Transaction";
import { asyncHandler } from "../utils/http";

export const monthlyReport = asyncHandler(async (req: AuthRequest, res: Response) => {
  const transactions = await Transaction.find({ userId: req.userId }).sort({ date: -1 });
  res.json({ month: new Date().toLocaleString("en-IN", { month: "long", year: "numeric" }), totalSpend: transactions.reduce((sum, item) => sum + item.amount, 0), transactionCount: transactions.length, highlights: ["Food delivery peaked during weekends", "One transaction requires fraud review", "Savings rate can improve by reducing subscriptions"], transactions });
});
export const exportReport = asyncHandler(async (req: AuthRequest, res: Response) => {
  res.json({ format: "json", generatedAt: new Date(), filename: "finsense-export.json", transactions: await Transaction.find({ userId: req.userId }).sort({ date: -1 }) });
});

