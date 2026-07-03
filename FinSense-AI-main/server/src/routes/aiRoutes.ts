import { Router } from "express";
import { categorize, chat, insights, predictions } from "../controllers/aiController";
import { protect } from "../middleware/auth";

export const aiRoutes = Router();
aiRoutes.use(protect);
aiRoutes.post("/chat", chat);
aiRoutes.get("/insights", insights);
aiRoutes.get("/predictions", predictions);
aiRoutes.post("/categorize", categorize);

