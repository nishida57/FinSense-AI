import { Router } from "express";
import { listNotifications, markRead } from "../controllers/notificationController";
import { protect } from "../middleware/auth";

export const notificationRoutes = Router();
notificationRoutes.use(protect);
notificationRoutes.get("/", listNotifications);
notificationRoutes.put("/:id/read", markRead);

