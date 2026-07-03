import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { Transaction } from "../models/Transaction";
import { User } from "../models/User";
import { calculateFinancialHealth } from "../services/aiService";
import { asyncHandler, HttpError } from "../utils/http";

export const summary = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = await User.findById(req.userId);
  if (!user) throw new HttpError(404, "User not found");
  const transactions = await Transaction.find({ userId: req.userId }).sort({ date: -1 });
  const expense = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const income = user.monthlyIncome + transactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  res.json({ income, expense, balance: income - expense, transactionCount: transactions.length, suspiciousCount: transactions.filter((item) => item.isSuspicious).length, health: calculateFinancialHealth(user, transactions) });
});

export const category = asyncHandler(async (req: AuthRequest, res: Response) => {
  const transactions = await Transaction.find({ userId: req.userId });
  const data = Object.values(transactions.reduce<Record<string, { category: string; amount: number }>>((acc, item) => {
    if (item.type === "expense") {
      acc[item.category] = acc[item.category] || { category: item.category, amount: 0 };
      acc[item.category].amount += item.amount;
    }
    return acc;
  }, {}));
  res.json(data);
});

export const monthly = asyncHandler(async (req: AuthRequest, res: Response) => {
  const transactions = await Transaction.find({ userId: req.userId });
  const data = Object.values(transactions.reduce<Record<string, { month: string; expense: number; income: number }>>((acc, item) => {
    const month = item.date.toLocaleString("en-IN", { month: "short" });
    acc[month] = acc[month] || { month, expense: 0, income: 0 };
    acc[month][item.type] += item.amount;
    return acc;
  }, {}));
  res.json(data.reverse());
});

export const merchants = asyncHandler(async (req: AuthRequest, res: Response) => {
  const transactions = await Transaction.find({ userId: req.userId });
  const data = Object.values(transactions.reduce<Record<string, { merchant: string; amount: number; count: number }>>((acc, item) => {
    acc[item.merchant] = acc[item.merchant] || { merchant: item.merchant, amount: 0, count: 0 };
    acc[item.merchant].amount += item.amount;
    acc[item.merchant].count += 1;
    return acc;
  }, {})).sort((a, b) => b.amount - a.amount);
  res.json(data);
});

