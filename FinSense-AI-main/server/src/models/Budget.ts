import { Document, Schema, Types, model } from "mongoose";

export interface IBudget extends Document {
  userId: Types.ObjectId;
  category: string;
  limit: number;
  spent: number;
  month: string;
  createdAt: Date;
}

const schema = new Schema<IBudget>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    category: { type: String, required: true },
    limit: { type: Number, required: true },
    spent: { type: Number, default: 0 },
    month: { type: String, required: true }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Budget = model<IBudget>("Budget", schema);

