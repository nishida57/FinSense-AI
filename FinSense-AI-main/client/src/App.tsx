import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/Layout";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { Login, Register, ForgotPassword } from "./pages/AuthPages";
import { Dashboard } from "./pages/Dashboard";
import { Landing } from "./pages/Landing";
import { TransactionsPage } from "./pages/Transactions";
import { AddExpense } from "./pages/AddExpense";
import {
  AiAssistant,
  AiInsightsCenter,
  Analytics,
  BudgetPlanner,
  CashExpenseEntry,
  FinancialHealth,
  Notifications,
  Profile,
  ReceiptScanner,
  Reports,
  SavingsGoals,
  ScamDetection,
  Settings,
  SpendingPredictions
} from "./pages/Modules";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<TransactionsPage />} />
          <Route path="/add-expense" element={<AddExpense />} />
          <Route path="/receipt-scanner" element={<ReceiptScanner />} />
          <Route path="/cash-expense" element={<CashExpenseEntry />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/budget-planner" element={<BudgetPlanner />} />
          <Route path="/savings-goals" element={<SavingsGoals />} />
          <Route path="/financial-health" element={<FinancialHealth />} />
          <Route path="/ai-assistant" element={<AiAssistant />} />
          <Route path="/ai-insights" element={<AiInsightsCenter />} />
          <Route path="/spending-predictions" element={<SpendingPredictions />} />
          <Route path="/scam-detection" element={<ScamDetection />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/app" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

