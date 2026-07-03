import axios from "axios";
import { Budget, Goal, Insight, NotificationItem, Summary, Transaction, User } from "../types";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("finsense_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authApi = {
  register: (payload: { name: string; email: string; password: string }) =>
    api.post<{ user: User; token: string }>("/auth/register", payload),
  login: (payload: { email: string; password: string }) => api.post<{ user: User; token: string }>("/auth/login", payload),
  me: () => api.get<User>("/auth/me")
};

/**
 * API endpoints organized by feature domain.
 * Each endpoint method returns a Promise with typed response data.
 */
export const endpoints = {
  // Transaction endpoints
  transactions: () => api.get<Transaction[]>("/transactions"),
  createTransaction: (payload: Partial<Transaction>) => api.post<Transaction>("/transactions", payload),
  
  // Budget and Goal endpoints
  budgets: () => api.get<Budget[]>("/budgets"),
  goals: () => api.get<Goal[]>("/goals"),
  
  // Analytics endpoints - aggregated spending data by various dimensions
  summary: () => api.get<Summary>("/analytics/summary"),
  category: () => api.get<{ category: string; amount: number }[]>("/analytics/category"),
  monthly: () => api.get<{ month: string; income: number; expense: number }[]>("/analytics/monthly"),
  merchants: () => api.get<{ merchant: string; amount: number; count: number }[]>("/analytics/merchants"),
  
  // AI endpoints - insights, predictions, and conversational AI
  insights: () => api.get<Insight[]>("/ai/insights"),
  predictions: () => api.get("/ai/predictions"),
  chat: (message: string) => api.post<{ answer: string }>("/ai/chat", { message }),
  
  // Scam detection endpoints
  scamAlerts: () => api.get("/scam/alerts"),
  scamStats: () => api.get("/scam/stats"),
  
  // Notification endpoints
  notifications: () => api.get<NotificationItem[]>("/notifications"),
  markRead: (id: string) => api.put<NotificationItem>(`/notifications/${id}/read`),
  
  // User profile endpoints
  profile: () => api.get<User>("/profile"),
  updateProfile: (payload: Partial<User>) => api.put<User>("/profile", payload),
  
  // Reporting endpoints
  report: () => api.get("/reports/monthly"),
  exportReport: () => api.get("/reports/export")
};

