import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";
import { errorHandler, notFound } from "./middleware/error";
import { aiRoutes } from "./routes/aiRoutes";
import { analyticsRoutes } from "./routes/analyticsRoutes";
import { authRoutes } from "./routes/authRoutes";
import { budgetRoutes } from "./routes/budgetRoutes";
import { goalRoutes } from "./routes/goalRoutes";
import { notificationRoutes } from "./routes/notificationRoutes";
import { profileRoutes } from "./routes/profileRoutes";
import { reportRoutes } from "./routes/reportRoutes";
import { scamRoutes } from "./routes/scamRoutes";
import { transactionRoutes } from "./routes/transactionRoutes";

dotenv.config();

export const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "FinSense AI API" }));
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/scam", scamRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/profile", profileRoutes);
app.use(notFound);
app.use(errorHandler);

