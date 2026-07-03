import { Types } from "mongoose";
import { AIInsight } from "../models/AIInsight";
import { Budget } from "../models/Budget";
import { Goal } from "../models/Goal";
import { Notification } from "../models/Notification";
import { ScamAlert } from "../models/ScamAlert";
import { Transaction } from "../models/Transaction";
import { calculateRiskScore, categorizeExpense, generateInsights } from "./aiService";

const rows = [
  ["PhonePe", 1200, "UPI"],
  ["Google Pay", 860, "UPI"],
  ["Swiggy", 540, "UPI"],
  ["Zomato", 730, "UPI"],
  ["Amazon", 3299, "Credit Card"],
  ["Netflix", 649, "Credit Card"],
  ["Rent", 22000, "Bank Transfer"],
  ["Electricity Bill", 2450, "UPI"],
  ["Petrol", 3100, "Debit Card"],
  ["Groceries", 5250, "UPI"],
  ["College Fees", 18000, "Bank Transfer"],
  ["Mobile Recharge", 399, "UPI"],
  ["Unknown QR Merchant", 42000, "UPI"]
];

export const seedDemoData = async (userId: string) => {
  const id = new Types.ObjectId(userId);
  if (await Transaction.countDocuments({ userId: id })) return;
  const now = new Date();
  const transactions = rows.map(([merchant, amount, paymentMethod], index) => {
    const date = new Date(now);
    date.setDate(Math.max(1, now.getDate() - index * 2));
    if (merchant === "Unknown QR Merchant") date.setHours(1, 30);
    const category = categorizeExpense(String(merchant));
    const risk = calculateRiskScore({ amount: Number(amount), merchant: String(merchant), category, date }, rows.slice(0, 8).map(([name]) => String(name)));
    return { userId: id, merchant, amount, paymentMethod, category, date, type: "expense", status: "completed", description: `${merchant} demo transaction`, riskScore: risk.riskScore, isSuspicious: risk.riskScore > 70 };
  });
  const created = await Transaction.insertMany(transactions);
  await Budget.insertMany([
    { userId: id, category: "Food", limit: 9000, spent: 1270, month: "2026-06" },
    { userId: id, category: "Shopping", limit: 8000, spent: 3299, month: "2026-06" },
    { userId: id, category: "Housing", limit: 24000, spent: 22000, month: "2026-06" },
    { userId: id, category: "Utilities", limit: 5000, spent: 2849, month: "2026-06" }
  ]);
  await Goal.insertMany([
    { userId: id, title: "Emergency Fund", targetAmount: 150000, savedAmount: 64000, deadline: new Date("2026-12-31"), category: "Safety" },
    { userId: id, title: "New Laptop", targetAmount: 110000, savedAmount: 35000, deadline: new Date("2026-10-15"), category: "Lifestyle" }
  ]);
  await Notification.insertMany([
    { userId: id, title: "Budget watch", message: "Housing budget is close to its monthly limit.", type: "warning" },
    { userId: id, title: "AI insight ready", message: "Your June spending forecast is available.", type: "info" }
  ]);
  const suspicious = created.find((item) => item.isSuspicious);
  if (suspicious) {
    await ScamAlert.create({ userId: id, transactionId: suspicious._id, riskScore: suspicious.riskScore, riskLevel: "high", reason: "High amount paid to a new late-night QR merchant", recommendation: "Verify the recipient UPI handle and contact your bank if this was not authorized." });
  }
  await AIInsight.insertMany(generateInsights(created).map((insight) => ({ ...insight, userId: id })));
};

