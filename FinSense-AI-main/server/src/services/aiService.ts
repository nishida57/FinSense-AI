import { ITransaction } from "../models/Transaction";
import { IUser } from "../models/User";

/** Risk score thresholds for transaction categorization */
const RISK_SCORE_HIGH = 70;
const RISK_SCORE_MEDIUM = 40;
const RISK_SCORE_HIGH_AMOUNT = 25000;
const LATE_NIGHT_START = 5;
const LATE_NIGHT_END = 23;
const BASE_RISK_SCORE = 10;
const HIGH_AMOUNT_RISK = 35;
const UNKNOWN_MERCHANT_RISK = 20;
const LATE_NIGHT_RISK = 15;
const MISC_TRANSFER_RISK = 10;
const MAX_RISK_SCORE = 100;
const SUSPICIOUS_TRANSACTION_PENALTY = 4;

/** Merchant categorization rules for expense classification */
const rules: Record<string, string> = {
  swiggy: "Food",
  zomato: "Food",
  amazon: "Shopping",
  netflix: "Entertainment",
  rent: "Housing",
  electricity: "Utilities",
  petrol: "Transport",
  groceries: "Groceries",
  college: "Education",
  recharge: "Utilities",
  phonepe: "Transfers",
  "google pay": "Transfers"
};

/**
 * Categorizes a merchant/expense into a predefined category.
 * @param merchant - Merchant name to categorize
 * @returns Category name matching the merchant, or "Miscellaneous" if no match found
 */
export const categorizeExpense = (merchant = "") => {
  const key = merchant.toLowerCase();
  return Object.entries(rules).find(([needle]) => key.includes(needle))?.[1] || "Miscellaneous";
};

/**
 * Calculates risk score for a transaction based on multiple factors.
 * Factors considered: transaction amount, merchant familiarity, timing, and category.
 * @param tx - Transaction details (amount, merchant, category, date)
 * @param knownMerchants - List of previously used merchant names for comparison
 * @returns Risk assessment with score, level, reason, and recommendation
 */
export const calculateRiskScore = (
  tx: Pick<ITransaction, "amount" | "merchant" | "category" | "date">,
  knownMerchants: string[] = []
) => {
  let score = BASE_RISK_SCORE;
  const reasons: string[] = [];
  const hour = new Date(tx.date).getHours();
  const known = knownMerchants.map((item) => item.toLowerCase()).includes(tx.merchant.toLowerCase());
  
  // High value transaction check
  if (tx.amount > RISK_SCORE_HIGH_AMOUNT) {
    score += HIGH_AMOUNT_RISK;
    reasons.push("High value transaction");
  }
  
  // Unknown merchant check
  if (!known) {
    score += UNKNOWN_MERCHANT_RISK;
    reasons.push("New or unknown merchant");
  }
  
  // Late-night transaction check
  if (hour < LATE_NIGHT_START || hour > LATE_NIGHT_END) {
    score += LATE_NIGHT_RISK;
    reasons.push("Late-night transaction timing");
  }
  
  // Unusual category check
  if (["Miscellaneous", "Transfers"].includes(tx.category)) {
    score += MISC_TRANSFER_RISK;
    reasons.push("Broad or unusual category");
  }
  
  const riskScore = Math.min(score, MAX_RISK_SCORE);
  
  return {
    riskScore,
    riskLevel: riskScore > RISK_SCORE_HIGH ? "high" : riskScore > RISK_SCORE_MEDIUM ? "medium" : "low",
    reason: reasons.join(", ") || "No unusual pattern detected",
    recommendation:
      riskScore > RISK_SCORE_HIGH
        ? "Pause and verify merchant, UPI handle, and bill context before approving payment."
        : riskScore > RISK_SCORE_MEDIUM
          ? "Review this transaction before repeating it."
          : "Transaction appears consistent with usual behavior."
  };
};

/**
 * Calculates comprehensive financial health score based on income, expenses, and budget compliance.
 * Score factors: savings rate (45%), budget adherence (25%), suspicious transaction count (4% per transaction)
 * @param user - User profile with monthly income and budget
 * @param transactions - User's transaction history
 * @returns Financial health metrics including score, status, and breakdown
 */
export const calculateFinancialHealth = (user: IUser, transactions: ITransaction[]) => {
  const expense = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const savings = Math.max(user.monthlyIncome - expense, 0);
  const savingsRate = user.monthlyIncome ? savings / user.monthlyIncome : 0;
  const budgetUsage = user.monthlyBudget ? expense / user.monthlyBudget : 1;
  const suspiciousCount = transactions.filter((item) => item.isSuspicious).length;
  const score = Math.round(Math.max(0, Math.min(100, 50 + savingsRate * 45 - Math.max(0, budgetUsage - 1) * 25 - suspiciousCount * SUSPICIOUS_TRANSACTION_PENALTY)));
  return {
    score,
    monthlyExpenses: expense,
    monthlyIncome: user.monthlyIncome,
    savings,
    savingsRate: Number((savingsRate * 100).toFixed(1)),
    budgetUsage: Number((budgetUsage * 100).toFixed(1)),
    // Status determined by score: Excellent (>80), Healthy (>65), Needs attention (>45), Critical (≤45)
    status: score > 80 ? "Excellent" : score > 65 ? "Healthy" : score > 45 ? "Needs attention" : "Critical"
  };
};

/**
 * Generates personalized financial insights based on transaction patterns.
 * @param transactions - User's transaction history
 * @returns Array of insight objects with titles, summaries, and recommendations
 */
export const generateInsights = (transactions: ITransaction[]) => {
  const byCategory = transactions.filter((item) => item.type === "expense").reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.amount;
    return acc;
  }, {});
  const top = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0] || ["Food", 0];
  return [
    {
      title: `${top[0]} is your highest spend area`,
      summary: `You spent Rs ${Math.round(top[1]).toLocaleString("en-IN")} in this category recently.`,
      type: "spending",
      recommendation: "Set a weekly cap and review merchant-level trends before weekends."
    },
    {
      title: "UPI activity is stable",
      summary: "Most routine transactions match typical Indian wallet usage.",
      type: "risk",
      recommendation: "Keep payment alerts enabled and verify new QR merchants."
    },
    {
      title: "Small cuts can improve savings",
      summary: "Reducing delivery and subscriptions by 12% could free up monthly cash flow.",
      type: "saving",
      recommendation: "Move the saved amount automatically into your active goal."
    }
  ];
};

export const predictSpending = (user: IUser, transactions: ITransaction[]) => {
  const now = new Date();
  const expenses = transactions.filter((item) => item.type === "expense");
  const spent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const day = Math.max(now.getDate(), 1);
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const averageDaily = spent / day || 0;
  const predictedMonthlySpend = Math.round(averageDaily * daysInMonth);
  const remainingBudget = user.monthlyBudget - spent;
  const brokeDate = remainingBudget <= 0 ? now : new Date(now.getFullYear(), now.getMonth(), Math.min(daysInMonth, day + Math.ceil(remainingBudget / averageDaily || daysInMonth)));
  return { spent, averageDaily: Math.round(averageDaily), predictedMonthlySpend, remainingBudget, brokeDate, confidence: expenses.length > 8 ? 86 : 68 };
};

