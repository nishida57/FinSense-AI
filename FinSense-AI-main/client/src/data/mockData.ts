import { Budget, Goal, Insight, NotificationItem, Summary, Transaction } from "../types";

export const demoUser = {
  id: "demo",
  name: "Aarav Mehta",
  email: "aarav@finsense.ai",
  monthlyIncome: 85000,
  monthlyBudget: 52000,
  currency: "INR"
};

export const transactions: Transaction[] = [
  {
    _id: "1",
    merchant: "Rent",
    amount: 22000,
    category: "Housing",
    paymentMethod: "Bank Transfer",
    type: "expense",
    date: "2026-06-02",
    status: "completed",
    description: "Monthly rent payment",
    riskScore: 18,
    isSuspicious: false
  },
  {
    _id: "2",
    merchant: "Swiggy",
    amount: 540,
    category: "Food",
    paymentMethod: "UPI",
    type: "expense",
    date: "2026-06-21",
    status: "completed",
    description: "Dinner order",
    riskScore: 12,
    isSuspicious: false
  },
  {
    _id: "3",
    merchant: "Amazon",
    amount: 3299,
    category: "Shopping",
    paymentMethod: "Credit Card",
    type: "expense",
    date: "2026-06-19",
    status: "completed",
    description: "Electronics accessory",
    riskScore: 25,
    isSuspicious: false
  },
  {
    _id: "4",
    merchant: "Netflix",
    amount: 649,
    category: "Entertainment",
    paymentMethod: "Credit Card",
    type: "expense",
    date: "2026-06-18",
    status: "completed",
    description: "Monthly subscription",
    riskScore: 9,
    isSuspicious: false
  },
  {
    _id: "5",
    merchant: "Electricity Bill",
    amount: 2450,
    category: "Utilities",
    paymentMethod: "UPI",
    type: "expense",
    date: "2026-06-17",
    status: "completed",
    description: "BESCOM payment",
    riskScore: 14,
    isSuspicious: false
  },
  {
    _id: "6",
    merchant: "Unknown QR Merchant",
    amount: 42000,
    category: "Miscellaneous",
    paymentMethod: "UPI",
    type: "expense",
    date: "2026-06-14T01:35:00",
    status: "completed",
    description: "Flagged QR transaction",
    riskScore: 92,
    isSuspicious: true
  },
  {
    _id: "7",
    merchant: "Groceries",
    amount: 5250,
    category: "Groceries",
    paymentMethod: "UPI",
    type: "expense",
    date: "2026-06-11",
    status: "completed",
    description: "Monthly supermarket run",
    riskScore: 18,
    isSuspicious: false
  },
  {
    _id: "8",
    merchant: "College Fees",
    amount: 18000,
    category: "Education",
    paymentMethod: "Bank Transfer",
    type: "expense",
    date: "2026-06-06",
    status: "completed",
    description: "Semester fee installment",
    riskScore: 20,
    isSuspicious: false
  }
];

export const summary: Summary = {
  income: 85000,
  expense: transactions.reduce((sum, item) => sum + item.amount, 0),
  balance: 85000 - transactions.reduce((sum, item) => sum + item.amount, 0),
  transactionCount: transactions.length,
  suspiciousCount: 1,
  health: {
    score: 72,
    monthlyExpenses: 74188,
    monthlyIncome: 85000,
    savings: 10812,
    savingsRate: 12.7,
    budgetUsage: 142.7,
    status: "Healthy"
  }
};

export const budgets: Budget[] = [
  { _id: "b1", category: "Food", limit: 9000, spent: 1270, month: "2026-06" },
  { _id: "b2", category: "Housing", limit: 24000, spent: 22000, month: "2026-06" },
  { _id: "b3", category: "Shopping", limit: 8000, spent: 3299, month: "2026-06" },
  { _id: "b4", category: "Utilities", limit: 5000, spent: 2849, month: "2026-06" }
];

export const goals: Goal[] = [
  { _id: "g1", title: "Emergency Fund", targetAmount: 150000, savedAmount: 64000, deadline: "2026-12-31", category: "Safety" },
  { _id: "g2", title: "New Laptop", targetAmount: 110000, savedAmount: 35000, deadline: "2026-10-15", category: "Lifestyle" },
  { _id: "g3", title: "Goa Trip", targetAmount: 45000, savedAmount: 18000, deadline: "2026-09-08", category: "Travel" }
];

export const insights: Insight[] = [
  {
    title: "Housing dominates this month",
    summary: "Rent and education payments account for most fixed outflow.",
    type: "budget",
    recommendation: "Track variable categories separately so fixed costs do not hide avoidable spends."
  },
  {
    title: "Suspicious QR payment detected",
    summary: "A high-value late-night payment is outside normal merchant behavior.",
    type: "risk",
    recommendation: "Confirm the merchant and keep transaction alerts enabled."
  },
  {
    title: "Food delivery is manageable",
    summary: "Swiggy and Zomato spend is under 15% of the food budget.",
    type: "saving",
    recommendation: "Keep weekday delivery below Rs 300 per order."
  }
];

export const notifications: NotificationItem[] = [
  { _id: "n1", title: "Budget watch", message: "Housing is at 92% of monthly limit.", type: "warning", isRead: false, createdAt: "2026-06-22" },
  { _id: "n2", title: "AI insight ready", message: "June spending prediction has been updated.", type: "info", isRead: false, createdAt: "2026-06-21" },
  { _id: "n3", title: "Goal progress", message: "Emergency Fund crossed Rs 64,000.", type: "success", isRead: true, createdAt: "2026-06-17" }
];

export const categoryChart = [
  { category: "Housing", amount: 22000 },
  { category: "Education", amount: 18000 },
  { category: "Groceries", amount: 5250 },
  { category: "Shopping", amount: 3299 },
  { category: "Utilities", amount: 2849 },
  { category: "Food", amount: 1270 }
];

export const monthlyChart = [
  { month: "Jan", income: 78000, expense: 51000 },
  { month: "Feb", income: 80000, expense: 54500 },
  { month: "Mar", income: 83000, expense: 58800 },
  { month: "Apr", income: 85000, expense: 49800 },
  { month: "May", income: 85000, expense: 61300 },
  { month: "Jun", income: 85000, expense: 74188 }
];

