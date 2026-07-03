import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { AIInsight } from "../models/AIInsight";
import { Transaction } from "../models/Transaction";
import { User } from "../models/User";
import { categorizeExpense, generateInsights, predictSpending } from "../services/aiService";
import { asyncHandler, HttpError } from "../utils/http";

export const chat = asyncHandler(async (req: AuthRequest, res: Response) => {
  const message = String(req.body.message || "").toLowerCase();
  const transactions = await Transaction.find({ userId: req.userId });
  const spend = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const top = [...transactions].sort((a, b) => b.amount - a.amount)[0];
  const answer = message.includes("save")
    ? "Try moving 10% of discretionary spends into your Emergency Fund right after salary credit."
    : message.includes("risk") || message.includes("scam")
      ? "Verify new QR merchants and unusually high late-night payments before repeating them."
      : `You have spent Rs ${Math.round(spend).toLocaleString("en-IN")} recently. Your largest item is ${top?.merchant || "not available"}.`;
  res.json({ answer, source: "mock-ai", createdAt: new Date() });
});

export const insights = asyncHandler(async (req: AuthRequest, res: Response) => {
  const saved = await AIInsight.find({ userId: req.userId }).sort({ createdAt: -1 });
  res.json(saved.length ? saved : generateInsights(await Transaction.find({ userId: req.userId })));
});

export const predictions = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.userId);
  if (!user) throw new HttpError(404, "User not found");
  res.json(predictSpending(user, await Transaction.find({ userId: req.userId })));
});

export const categorize = asyncHandler(async (req, res: Response) => {
  res.json({ merchant: req.body.merchant, category: categorizeExpense(req.body.merchant || "") });
});

