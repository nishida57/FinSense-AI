import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { ScamAlert } from "../models/ScamAlert";
import { Transaction } from "../models/Transaction";
import { calculateRiskScore } from "../services/aiService";
import { asyncHandler } from "../utils/http";

export const alerts = asyncHandler(async (req: AuthRequest, res: Response) => res.json(await ScamAlert.find({ userId: req.userId }).populate("transactionId").sort({ createdAt: -1 })));
export const analyze = asyncHandler(async (req: AuthRequest, res: Response) => {
  const known = await Transaction.distinct("merchant", { userId: req.userId });
  res.json(calculateRiskScore({ amount: Number(req.body.amount), merchant: req.body.merchant || "Unknown merchant", category: req.body.category || "Miscellaneous", date: req.body.date ? new Date(req.body.date) : new Date() }, known));
});
export const stats = asyncHandler(async (req: AuthRequest, res: Response) => {
  const transactions = await Transaction.find({ userId: req.userId });
  const avg = transactions.length ? transactions.reduce((sum, item) => sum + item.riskScore, 0) / transactions.length : 0;
  res.json({ alertsCount: await ScamAlert.countDocuments({ userId: req.userId }), suspiciousTransactions: transactions.filter((item) => item.isSuspicious).length, averageRiskScore: Math.round(avg), protectedTransactions: transactions.filter((item) => item.riskScore < 40).length });
});

