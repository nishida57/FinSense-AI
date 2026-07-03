import { Document, Schema, Types, model } from "mongoose";

export interface IGoal extends Document {
  userId: Types.ObjectId;
  title: string;
  targetAmount: number;
  savedAmount: number;
  deadline: Date;
  category: string;
  createdAt: Date;
}

const schema = new Schema<IGoal>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    targetAmount: { type: Number, required: true },
    savedAmount: { type: Number, default: 0 },
    deadline: { type: Date, required: true },
    category: { type: String, default: "Savings" }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Goal = model<IGoal>("Goal", schema);

