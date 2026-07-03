import { Document, Schema, model } from "mongoose";

/**
 * User model interface representing an authenticated user in the system.
 * Each user has financial parameters (income, budget) that are used for analytics and recommendations.
 * Password is excluded from default queries for security (select: false).
 */
export interface IUser extends Document {
  /** User's full name */
  name: string;
  /** Unique email address, used for authentication */
  email: string;
  /** Hashed password, excluded from default queries */
  password: string;
  /** Monthly income in INR, defaults to 85000 */
  monthlyIncome: number;
  /** Monthly budget limit in INR, defaults to 52000 */
  monthlyBudget: number;
  /** Currency code (defaults to INR) */
  currency: string;
  /** Account creation timestamp */
  createdAt: Date;
}

const schema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    monthlyIncome: { type: Number, default: 85000 },
    monthlyBudget: { type: Number, default: 52000 },
    currency: { type: String, default: "INR" }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const User = model<IUser>("User", schema);

