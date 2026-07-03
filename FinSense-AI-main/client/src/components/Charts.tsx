import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "./ui";
import { money } from "../utils/format";

/**
 * Chart color palette used across all visualization components.
 * Colors chosen for accessibility and brand consistency:
 * - Blue (#2563eb): Primary/Income
 * - Green (#10b981): Secondary/Savings
 * - Indigo (#6366f1): Tertiary
 * - Amber (#f59e0b): Warning/Attention
 * - Red (#ef4444): Risk/Expense
 * - Teal (#14b8a6): Accent
 */
const colors = ["#2563eb", "#10b981", "#6366f1", "#f59e0b", "#ef4444", "#14b8a6"];

export const SpendingLineChart = ({ data }: { data: { month: string; income: number; expense: number }[] }) => (
  <Card className="h-[360px]">
    <div className="mb-4 flex items-center justify-between">
      <div>
        <h3 className="font-semibold text-slate-950 dark:text-white">Cashflow trend</h3>
        <p className="text-sm text-slate-500 dark:text-zinc-400">Income versus expenses</p>
      </div>
    </div>
    <ResponsiveContainer width="100%" height="82%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e4e7ec" />
        <XAxis dataKey="month" stroke="#667085" fontSize={12} />
        <YAxis stroke="#667085" fontSize={12} tickFormatter={(value) => `₹${Number(value) / 1000}k`} />
        <Tooltip formatter={(value) => money(Number(value))} />
        <Line type="monotone" dataKey="income" stroke="#10b981" strokeWidth={3} dot={false} />
        <Line type="monotone" dataKey="expense" stroke="#2563eb" strokeWidth={3} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </Card>
);

export const CategoryPieChart = ({ data }: { data: { category: string; amount: number }[] }) => (
  <Card className="h-[360px]">
    <h3 className="font-semibold text-slate-950 dark:text-white">Category mix</h3>
    <p className="mb-3 text-sm text-slate-500 dark:text-zinc-400">Current month expense split</p>
    <ResponsiveContainer width="100%" height="75%">
      <PieChart>
        <Pie data={data} dataKey="amount" nameKey="category" innerRadius={68} outerRadius={105} paddingAngle={3}>
          {data.map((_, index) => (
            <Cell key={index} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => money(Number(value))} />
      </PieChart>
    </ResponsiveContainer>
  </Card>
);

export const MerchantBarChart = ({ data }: { data: { merchant: string; amount: number }[] }) => (
  <Card className="h-[360px]">
    <h3 className="font-semibold text-slate-950 dark:text-white">Top merchants</h3>
    <p className="mb-3 text-sm text-slate-500 dark:text-zinc-400">Highest merchant-level spends</p>
    <ResponsiveContainer width="100%" height="78%">
      <BarChart data={data.slice(0, 7)}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e4e7ec" />
        <XAxis dataKey="merchant" stroke="#667085" fontSize={12} interval={0} angle={-18} textAnchor="end" height={70} />
        <YAxis stroke="#667085" fontSize={12} tickFormatter={(value) => `₹${Number(value) / 1000}k`} />
        <Tooltip formatter={(value) => money(Number(value))} />
        <Bar dataKey="amount" radius={[8, 8, 0, 0]} fill="#6366f1" />
      </BarChart>
    </ResponsiveContainer>
  </Card>
);

