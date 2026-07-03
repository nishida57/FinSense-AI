import {
  AlertTriangle,
  Bell,
  Bot,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  Gauge,
  MessageSquare,
  PiggyBank,
  ScanLine,
  Send,
  ShieldAlert,
  Sparkles,
  Target,
  Upload,
  WalletCards
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { CategoryPieChart, MerchantBarChart, SpendingLineChart } from "../components/Charts";
import { EmptyState } from "../components/Layout";
import { Badge, Button, Card, Input, Progress, Select, Stat } from "../components/ui";
import { budgets as demoBudgets, categoryChart, goals as demoGoals, insights as demoInsights, monthlyChart, notifications as demoNotifications, summary as demoSummary, transactions } from "../data/mockData";
import { useAuth } from "../hooks/useAuth";
import { endpoints } from "../services/api";
import { Budget, Goal, Insight, NotificationItem, Summary } from "../types";
import { money, percent, shortDate } from "../utils/format";

export const ReceiptScanner = () => (
  <div className="grid gap-5 lg:grid-cols-[0.9fr_1fr]">
    <Card>
      <div className="flex h-72 flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 text-center dark:border-white/10 dark:bg-white/5">
        <ScanLine size={44} className="text-indigo-500" />
        <h2 className="mt-4 text-xl font-bold">Receipt scanner</h2>
        <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-zinc-400">Upload or drag a receipt image. OCR is mocked now and ready for an AI vision service later.</p>
        <Button className="mt-5">
          <Upload size={17} /> Upload receipt
        </Button>
      </div>
    </Card>
    <Card>
      <h3 className="font-semibold">Extracted preview</h3>
      <div className="mt-5 space-y-3">
        {[
          ["Merchant", "Swiggy"],
          ["Amount", "₹540"],
          ["Category", "Food"],
          ["Confidence", "92%"]
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between rounded-lg bg-slate-50 p-3 dark:bg-white/5">
            <span className="text-sm text-slate-500">{label}</span>
            <span className="font-semibold">{value}</span>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

export const CashExpenseEntry = () => (
  <Card className="max-w-2xl">
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10">
        <WalletCards />
      </div>
      <div>
        <h2 className="text-xl font-bold">Cash expense entry</h2>
        <p className="text-sm text-slate-500 dark:text-zinc-400">Capture offline spends without bank integrations.</p>
      </div>
    </div>
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
      <Input placeholder="Merchant or note" defaultValue="Petrol" />
      <Input placeholder="Amount" type="number" defaultValue={3100} />
      <Select defaultValue="Transport">
        <option>Transport</option>
        <option>Food</option>
        <option>Groceries</option>
        <option>Miscellaneous</option>
      </Select>
      <Input type="date" defaultValue="2026-06-28" />
      <Button className="sm:col-span-2">Save cash expense</Button>
    </form>
  </Card>
);

export const Analytics = () => {
  const [monthly, setMonthly] = useState(monthlyChart);
  const [category, setCategory] = useState(categoryChart);
  const merchantData = useMemo(() => transactions.map((item) => ({ merchant: item.merchant, amount: item.amount })), []);

  useEffect(() => {
    Promise.allSettled([endpoints.monthly(), endpoints.category()]).then(([monthlyRes, categoryRes]) => {
      if (monthlyRes.status === "fulfilled") setMonthly(monthlyRes.value.data);
      if (categoryRes.status === "fulfilled") setCategory(categoryRes.value.data);
    });
  }, []);

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <SpendingLineChart data={monthly} />
      <CategoryPieChart data={category} />
      <div className="xl:col-span-2">
        <MerchantBarChart data={merchantData} />
      </div>
    </div>
  );
};

export const BudgetPlanner = () => {
  const [budgets, setBudgets] = useState<Budget[]>(demoBudgets);
  useEffect(() => {
    endpoints
      .budgets()
      .then((res) => setBudgets(res.data))
      .catch(() => undefined);
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.7fr]">
      <Card>
        <h2 className="text-xl font-bold">Budget planner</h2>
        <div className="mt-5 space-y-4">
          {budgets.map((budget) => {
            const used = (budget.spent / budget.limit) * 100;
            return (
              <div key={budget._id} className="rounded-lg border border-slate-200 p-4 dark:border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{budget.category}</p>
                    <p className="text-sm text-slate-500">{money(budget.spent)} spent of {money(budget.limit)}</p>
                  </div>
                  <Badge tone={used > 90 ? "red" : used > 70 ? "amber" : "green"}>{percent(used)}</Badge>
                </div>
                <div className="mt-3">
                  <Progress value={used} tone={used > 90 ? "red" : used > 70 ? "amber" : "green"} />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold">Create budget</h3>
        <form className="mt-4 space-y-3" onSubmit={(event) => event.preventDefault()}>
          <Input placeholder="Category" />
          <Input placeholder="Monthly limit" type="number" />
          <Input type="month" defaultValue="2026-06" />
          <Button className="w-full">Add budget</Button>
        </form>
      </Card>
    </div>
  );
};

export const SavingsGoals = () => {
  const [goals, setGoals] = useState<Goal[]>(demoGoals);
  useEffect(() => {
    endpoints
      .goals()
      .then((res) => setGoals(res.data))
      .catch(() => undefined);
  }, []);

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {goals.map((goal) => {
        const progress = (goal.savedAmount / goal.targetAmount) * 100;
        return (
          <Card key={goal._id}>
            <div className="flex items-center justify-between">
              <Target className="text-indigo-500" />
              <Badge tone="blue">{goal.category}</Badge>
            </div>
            <h2 className="mt-4 text-lg font-bold">{goal.title}</h2>
            <p className="mt-1 text-sm text-slate-500">Due {shortDate(goal.deadline)}</p>
            <p className="mt-5 text-2xl font-bold">{money(goal.savedAmount)}</p>
            <p className="text-sm text-slate-500">of {money(goal.targetAmount)}</p>
            <div className="mt-4">
              <Progress value={progress} tone="green" />
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export const FinancialHealth = () => {
  const [summary, setSummary] = useState<Summary>(demoSummary);
  useEffect(() => {
    endpoints
      .summary()
      .then((res) => setSummary(res.data))
      .catch(() => undefined);
  }, []);

  return (
    <div className="grid gap-5 lg:grid-cols-[0.8fr_1fr]">
      <Card className="text-center">
        <Gauge className="mx-auto text-emerald-500" size={42} />
        <p className="mt-5 text-7xl font-bold">{summary.health.score}</p>
        <p className="mt-2 text-lg font-semibold">{summary.health.status}</p>
        <div className="mt-6">
          <Progress value={summary.health.score} tone={summary.health.score > 70 ? "green" : "amber"} />
        </div>
      </Card>
      <div className="grid gap-4 sm:grid-cols-2">
        <Stat label="Savings" value={money(summary.health.savings)} meta={`${summary.health.savingsRate}% of income`} icon={<PiggyBank />} />
        <Stat label="Budget usage" value={`${summary.health.budgetUsage}%`} meta="Monthly budget utilization" icon={<CalendarDays />} />
        <Stat label="Risk alerts" value={String(summary.suspiciousCount)} meta="Requires review" icon={<AlertTriangle />} />
        <Stat label="Balance" value={money(summary.balance)} meta="After tracked expenses" icon={<CheckCircle2 />} />
      </div>
    </div>
  );
};

export const AiAssistant = () => {
  const [message, setMessage] = useState("How can I save more this month?");
  const [thread, setThread] = useState([
    { role: "assistant", text: "Ask me about savings, scams, budgets, or merchant behavior. I use local mock AI logic for now." }
  ]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const userMessage = message;
    setThread((items) => [...items, { role: "user", text: userMessage }]);
    setMessage("");
    const answer = await endpoints
      .chat(userMessage)
      .then((res) => res.data.answer)
      .catch(() => "Reduce discretionary food, subscriptions, and shopping by 10-12%, then redirect the difference to your Emergency Fund.");
    setThread((items) => [...items, { role: "assistant", text: answer }]);
  };

  return (
    <Card className="mx-auto max-w-4xl">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10">
          <Bot />
        </div>
        <div>
          <h2 className="text-xl font-bold">AI Assistant</h2>
          <p className="text-sm text-slate-500">Mock chat service, structured for Gemini/OpenAI later.</p>
        </div>
      </div>
      <div className="h-[430px] space-y-3 overflow-y-auto rounded-lg bg-slate-50 p-4 dark:bg-white/5">
        {thread.map((item, index) => (
          <div key={index} className={`flex ${item.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[78%] rounded-lg px-4 py-3 text-sm ${item.role === "user" ? "bg-slate-950 text-white dark:bg-white dark:text-zinc-950" : "bg-white shadow-sm dark:bg-zinc-900"}`}>
              {item.text}
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="mt-4 flex gap-2">
        <Input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask FinSense..." />
        <Button>
          <Send size={17} /> Send
        </Button>
      </form>
    </Card>
  );
};

export const AiInsightsCenter = () => {
  const [insights, setInsights] = useState<Insight[]>(demoInsights);
  useEffect(() => {
    endpoints
      .insights()
      .then((res) => setInsights(res.data))
      .catch(() => undefined);
  }, []);

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {insights.map((insight) => (
        <Card key={insight.title}>
          <Sparkles className="text-indigo-500" />
          <Badge tone={insight.type === "risk" ? "red" : "blue"}>{insight.type}</Badge>
          <h2 className="mt-4 text-lg font-bold">{insight.title}</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">{insight.summary}</p>
          <p className="mt-5 rounded-lg bg-slate-50 p-3 text-sm font-medium dark:bg-white/5">{insight.recommendation}</p>
        </Card>
      ))}
    </div>
  );
};

export const SpendingPredictions = () => {
  const [prediction, setPrediction] = useState({
    spent: 74188,
    averageDaily: 2649,
    predictedMonthlySpend: 82119,
    remainingBudget: -22188,
    brokeDate: "2026-06-20",
    confidence: 86
  });

  useEffect(() => {
    endpoints
      .predictions()
      .then((res) => setPrediction(res.data))
      .catch(() => undefined);
  }, []);

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      <Stat label="Spent so far" value={money(prediction.spent)} meta="Current month" icon={<WalletCards />} />
      <Stat label="Avg daily spend" value={money(prediction.averageDaily)} meta="Based on transaction pace" icon={<CalendarDays />} />
      <Stat label="Predicted spend" value={money(prediction.predictedMonthlySpend)} meta={`${prediction.confidence}% confidence`} icon={<PiggyBank />} />
      <Stat label="Budget runway" value={shortDate(prediction.brokeDate)} meta={prediction.remainingBudget < 0 ? "Budget crossed" : "Estimated date"} icon={<AlertTriangle />} />
      <Card className="md:col-span-2 xl:col-span-4">
        <h2 className="font-semibold">Prediction narrative</h2>
        <p className="mt-3 text-slate-500 dark:text-zinc-400">
          If daily spending continues at {money(prediction.averageDaily)}, projected month-end spend is {money(prediction.predictedMonthlySpend)}. The forecast uses local mock AI averaging and can later be replaced by a hosted model.
        </p>
      </Card>
    </div>
  );
};

export const ScamDetection = () => {
  const [stats, setStats] = useState({ alertsCount: 1, suspiciousTransactions: 1, averageRiskScore: 26, protectedTransactions: 7 });
  useEffect(() => {
    endpoints
      .scamStats()
      .then((res) => setStats(res.data))
      .catch(() => undefined);
  }, []);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-4">
        <Stat label="Alerts" value={String(stats.alertsCount)} meta="Open scam alerts" icon={<ShieldAlert />} />
        <Stat label="Suspicious" value={String(stats.suspiciousTransactions)} meta="High risk transactions" icon={<AlertTriangle />} />
        <Stat label="Avg risk" value={`${stats.averageRiskScore}/100`} meta="Across all payments" icon={<Gauge />} />
        <Stat label="Protected" value={String(stats.protectedTransactions)} meta="Low-risk payments" icon={<CheckCircle2 />} />
      </div>
      <Card>
        <h2 className="text-xl font-bold">Risk queue</h2>
        <div className="mt-5 space-y-3">
          {transactions.filter((item) => item.isSuspicious).map((item) => (
            <div key={item._id} className="flex flex-col gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4 dark:border-rose-500/20 dark:bg-rose-500/10 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{item.merchant}</p>
                <p className="text-sm text-rose-700 dark:text-rose-300">High amount, unknown merchant, unusual timing</p>
              </div>
              <Badge tone="red">Risk {item.riskScore}/100</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export const Reports = () => (
  <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Monthly report</h2>
          <p className="text-sm text-slate-500">June 2026 spending summary</p>
        </div>
        <Button>
          <Download size={17} /> Export
        </Button>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Total spend" value={money(74188)} icon={<FileText />} />
        <Stat label="Transactions" value="8" icon={<MessageSquare />} />
        <Stat label="Alerts" value="1" icon={<ShieldAlert />} />
      </div>
    </Card>
    <EmptyState icon={<FileText />} title="JSON export available" message="The backend returns monthly report and export payloads that can become PDF/CSV exports later." />
  </div>
);

export const Notifications = () => {
  const [items, setItems] = useState<NotificationItem[]>(demoNotifications);
  useEffect(() => {
    endpoints
      .notifications()
      .then((res) => setItems(res.data))
      .catch(() => undefined);
  }, []);

  return (
    <Card>
      <h2 className="text-xl font-bold">Notifications</h2>
      <div className="mt-5 space-y-3">
        {items.map((item) => (
          <div key={item._id} className="flex items-start gap-3 rounded-lg border border-slate-200 p-4 dark:border-white/10">
            <Bell className={item.isRead ? "text-slate-400" : "text-blue-500"} />
            <div className="flex-1">
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-slate-500">{item.message}</p>
            </div>
            <Badge tone={item.isRead ? "slate" : "blue"}>{item.isRead ? "Read" : "New"}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
};

export const Profile = () => {
  const { user } = useAuth();
  return (
    <Card className="max-w-2xl">
      <h2 className="text-xl font-bold">Profile</h2>
      <form className="mt-5 grid gap-4 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
        <Input defaultValue={user?.name} placeholder="Name" />
        <Input defaultValue={user?.email} placeholder="Email" disabled />
        <Input defaultValue={user?.monthlyIncome || 85000} placeholder="Monthly income" type="number" />
        <Input defaultValue={user?.monthlyBudget || 52000} placeholder="Monthly budget" type="number" />
        <Select defaultValue={user?.currency || "INR"}>
          <option>INR</option>
          <option>USD</option>
        </Select>
        <Button>Update profile</Button>
      </form>
    </Card>
  );
};

export const Settings = () => (
  <div className="grid gap-5 lg:grid-cols-2">
    <Card>
      <h2 className="text-xl font-bold">Settings</h2>
      <div className="mt-5 space-y-4">
        {["Email notifications", "Risk alerts", "AI weekly summary", "Dark mode follows topbar toggle"].map((item, index) => (
          <label key={item} className="flex items-center justify-between rounded-lg border border-slate-200 p-4 dark:border-white/10">
            <span className="font-medium">{item}</span>
            <input type="checkbox" defaultChecked={index < 3} className="h-5 w-5 accent-slate-950" />
          </label>
        ))}
      </div>
    </Card>
    <Card>
      <h3 className="font-semibold">API integration readiness</h3>
      <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">Mock AI, banking, and report services are isolated so real providers can be added without redesigning the app.</p>
      <div className="mt-5 space-y-3">
        {["Gemini/OpenAI adapter", "Receipt OCR provider", "CSV/PDF report export", "Banking sandbox connector"].map((item) => (
          <div key={item} className="flex items-center gap-2 rounded-lg bg-slate-50 p-3 dark:bg-white/5">
            <CheckCircle2 size={17} className="text-emerald-500" />
            <span className="text-sm font-medium">{item}</span>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

