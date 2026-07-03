import { AlertTriangle, ArrowUpRight, Bot, IndianRupee, ShieldCheck, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { CategoryPieChart, SpendingLineChart } from "../components/Charts";
import { Badge, Card, Progress, Stat } from "../components/ui";
import { categoryChart, insights as demoInsights, monthlyChart, summary as demoSummary, transactions as demoTransactions } from "../data/mockData";
import { endpoints } from "../services/api";
import { Insight, Summary, Transaction } from "../types";
import { money, shortDate } from "../utils/format";

export const Dashboard = () => {
  const [summary, setSummary] = useState<Summary>(demoSummary);
  const [transactions, setTransactions] = useState<Transaction[]>(demoTransactions);
  const [insights, setInsights] = useState<Insight[]>(demoInsights);
  const [category, setCategory] = useState(categoryChart);
  const [monthly, setMonthly] = useState(monthlyChart);

  useEffect(() => {
    Promise.allSettled([endpoints.summary(), endpoints.transactions(), endpoints.insights(), endpoints.category(), endpoints.monthly()]).then(([summaryRes, txRes, insightRes, catRes, monthlyRes]) => {
      if (summaryRes.status === "fulfilled") setSummary(summaryRes.value.data);
      if (txRes.status === "fulfilled") setTransactions(txRes.value.data);
      if (insightRes.status === "fulfilled") setInsights(insightRes.value.data);
      if (catRes.status === "fulfilled") setCategory(catRes.value.data);
      if (monthlyRes.status === "fulfilled") setMonthly(monthlyRes.value.data);
    });
  }, []);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat label="Income" value={money(summary.income)} meta="Includes monthly profile income" icon={<IndianRupee size={20} />} />
        <Stat label="Expenses" value={money(summary.expense)} meta={`${summary.transactionCount} tracked transactions`} icon={<Wallet size={20} />} />
        <Stat label="Balance" value={money(summary.balance)} meta={`${summary.health.savingsRate}% savings rate`} icon={<ArrowUpRight size={20} />} />
        <Stat label="Risk alerts" value={String(summary.suspiciousCount)} meta="Suspicious transactions detected" icon={<AlertTriangle size={20} />} />
      </section>
      <section className="grid gap-4 lg:grid-cols-[1.35fr_0.9fr]">
        <SpendingLineChart data={monthly} />
        <CategoryPieChart data={category} />
      </section>
      <section className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-950 dark:text-white">Recent transactions</h2>
              <p className="text-sm text-slate-500 dark:text-zinc-400">Live from API with demo fallback</p>
            </div>
            <Badge tone="blue">Indian demo data</Badge>
          </div>
          <div className="space-y-3">
            {transactions.slice(0, 6).map((item) => (
              <div key={item._id} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 dark:border-white/10">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 font-bold text-slate-700 dark:bg-white/10 dark:text-white">{item.merchant[0]}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{item.merchant}</p>
                  <p className="text-sm text-slate-500 dark:text-zinc-400">
                    {item.category} · {shortDate(item.date)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{money(item.amount)}</p>
                  <Badge tone={item.isSuspicious ? "red" : "green"}>{item.riskScore}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10">
              <ShieldCheck />
            </div>
            <div>
              <h2 className="font-semibold">Financial health</h2>
              <p className="text-sm text-slate-500 dark:text-zinc-400">{summary.health.status}</p>
            </div>
          </div>
          <p className="mt-6 text-5xl font-bold">{summary.health.score}</p>
          <Progress value={summary.health.score} tone={summary.health.score > 70 ? "green" : "amber"} />
          <div className="mt-6 space-y-3">
            {insights.slice(0, 3).map((item) => (
              <div key={item.title} className="rounded-lg bg-slate-50 p-3 dark:bg-white/5">
                <div className="flex items-center gap-2">
                  <Bot size={16} className="text-indigo-500" />
                  <p className="font-semibold">{item.title}</p>
                </div>
                <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">{item.recommendation}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
};

