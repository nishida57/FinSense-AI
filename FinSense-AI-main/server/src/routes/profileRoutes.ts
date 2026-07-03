import { Router } from "express";
import { getProfile, updateProfile } from "../controllers/profileController";
import { protect } from "../middleware/auth";

export const profileRoutes = Router();
profileRoutes.use(protect);
profileRoutes.get("/", getProfile);
profileRoutes.put("/", updateProfile);

