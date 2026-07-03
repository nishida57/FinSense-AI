import { Router } from "express";
import { createBudget, deleteBudget, listBudgets, updateBudget } from "../controllers/budgetController";
import { protect } from "../middleware/auth";

export const budgetRoutes = Router();
budgetRoutes.use(protect);
budgetRoutes.route("/").get(listBudgets).post(createBudget);
budgetRoutes.route("/:id").put(updateBudget).delete(deleteBudget);

