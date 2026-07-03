import { Document, Schema, Types, model } from "mongoose";

export interface IAIInsight extends Document {
  userId: Types.ObjectId;
  title: string;
  summary: string;
  type: "saving" | "budget" | "spending" | "risk";
  recommendation: string;
  createdAt: Date;
}

const schema = new Schema<IAIInsight>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    type: { type: String, enum: ["saving", "budget", "spending", "risk"], default: "spending" },
    recommendation: { type: String, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const AIInsight = model<IAIInsight>("AIInsight", schema);

