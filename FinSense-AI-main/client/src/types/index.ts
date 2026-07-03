export type User = {
  id: string;
  name: string;
  email: string;
  monthlyIncome: number;
  monthlyBudget: number;
  currency: string;
};

export type Transaction = {
  _id: string;
  amount: number;
  merchant: string;
  category: string;
  paymentMethod: string;
  type: "income" | "expense";
  date: string;
  status: "completed" | "pending" | "failed";
  description?: string;
  riskScore: number;
  isSuspicious: boolean;
};

export type Budget = {
  _id: string;
  category: string;
  limit: number;
  spent: number;
  month: string;
};

export type Goal = {
  _id: string;
  title: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string;
  category: string;
};

export type Insight = {
  _id?: string;
  title: string;
  summary: string;
  type: "saving" | "budget" | "spending" | "risk";
  recommendation: string;
};

export type NotificationItem = {
  _id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "alert";
  isRead: boolean;
  createdAt: string;
};

export type Summary = {
  income: number;
  expense: number;
  balance: number;
  transactionCount: number;
  suspiciousCount: number;
  health: {
    score: number;
    monthlyExpenses: number;
    monthlyIncome: number;
    savings: number;
    savingsRate: number;
    budgetUsage: number;
    status: string;
  };
};

