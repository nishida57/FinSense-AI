import { Document, Schema, Types, model } from "mongoose";

export interface IScamAlert extends Document {
  userId: Types.ObjectId;
  transactionId?: Types.ObjectId;
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
  reason: string;
  recommendation: string;
  createdAt: Date;
}

const schema = new Schema<IScamAlert>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    transactionId: { type: Schema.Types.ObjectId, ref: "Transaction" },
    riskScore: { type: Number, required: true },
    riskLevel: { type: String, enum: ["low", "medium", "high"], required: true },
    reason: { type: String, required: true },
    recommendation: { type: String, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const ScamAlert = model<IScamAlert>("ScamAlert", schema);

