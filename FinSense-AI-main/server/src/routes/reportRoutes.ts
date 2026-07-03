import { Router } from "express";
import { exportReport, monthlyReport } from "../controllers/reportController";
import { protect } from "../middleware/auth";

export const reportRoutes = Router();
reportRoutes.use(protect);
reportRoutes.get("/monthly", monthlyReport);
reportRoutes.get("/export", exportReport);

