import { Router } from "express";
import { createGoal, deleteGoal, listGoals, updateGoal } from "../controllers/goalController";
import { protect } from "../middleware/auth";

export const goalRoutes = Router();
goalRoutes.use(protect);
goalRoutes.route("/").get(listGoals).post(createGoal);
goalRoutes.route("/:id").put(updateGoal).delete(deleteGoal);

