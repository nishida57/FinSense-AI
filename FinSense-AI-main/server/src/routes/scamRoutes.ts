import { Router } from "express";
import { alerts, analyze, stats } from "../controllers/scamController";
import { protect } from "../middleware/auth";

export const scamRoutes = Router();
scamRoutes.use(protect);
scamRoutes.get("/alerts", alerts);
scamRoutes.post("/analyze", analyze);
scamRoutes.get("/stats", stats);

