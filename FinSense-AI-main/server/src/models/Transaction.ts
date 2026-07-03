import { Document, Schema, Types, model } from "mongoose";

/**
 * Transaction model interface representing a financial transaction (income or expense).
 * Each transaction is associated with a user and includes risk assessment data.
 * Payment method defaults to UPI as it's the primary Indian payment method.
 */
export interface ITransaction extends Document {
  /** Reference to the User who made this transaction */
  userId: Types.ObjectId;
  /** Transaction amount in INR */
  amount: number;
  /** Merchant or payee name */
  merchant: string;
  /** Expense category (e.g., Food, Shopping, Housing) - determined by categorizeExpense() */
  category: string;
  /** Payment method used (e.g., UPI, Card, Cash) - defaults to UPI */
  paymentMethod: string;
  /** Transaction direction: income (money in) or expense (money out) */
  type: "income" | "expense";
  /** Transaction date/time */
  date: Date;
  /** Transaction status: completed, pending, or failed */
  status: "completed" | "pending" | "failed";
  /** Optional description or notes about the transaction */
  description?: string;
  /** Risk score (0-100) calculated by calculateRiskScore() */
  riskScore: number;
  /** Whether this transaction was flagged as suspicious by AI analysis */
  isSuspicious: boolean;
  /** Account creation timestamp */
  createdAt: Date;
}

const schema = new Schema<ITransaction>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    amount: { type: Number, required: true },
    merchant: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    paymentMethod: { type: String, default: "UPI" },
    type: { type: String, enum: ["income", "expense"], default: "expense" },
    date: { type: Date, default: Date.now },
    status: { type: String, enum: ["completed", "pending", "failed"], default: "completed" },
    description: String,
    riskScore: { type: Number, default: 10 },
    isSuspicious: { type: Boolean, default: false }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Transaction = model<ITransaction>("Transaction", schema);

