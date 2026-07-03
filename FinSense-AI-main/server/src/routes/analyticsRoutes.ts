import { Router } from "express";
import { category, merchants, monthly, summary } from "../controllers/analyticsController";
import { protect } from "../middleware/auth";

export const analyticsRoutes = Router();
analyticsRoutes.use(protect);
analyticsRoutes.get("/summary", summary);
analyticsRoutes.get("/category", category);
analyticsRoutes.get("/monthly", monthly);
analyticsRoutes.get("/merchants", merchants);

