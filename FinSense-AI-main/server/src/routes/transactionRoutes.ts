import { Router } from "express";
import { createTransaction, deleteTransaction, getTransaction, listTransactions, updateTransaction } from "../controllers/transactionController";
import { protect } from "../middleware/auth";

export const transactionRoutes = Router();
transactionRoutes.use(protect);
transactionRoutes.route("/").get(listTransactions).post(createTransaction);
transactionRoutes.route("/:id").get(getTransaction).put(updateTransaction).delete(deleteTransaction);

