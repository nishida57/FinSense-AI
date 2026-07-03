import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { TransactionDrawer } from "../components/TransactionDrawer";
import { Badge, Card, Input } from "../components/ui";
import { transactions as demoTransactions } from "../data/mockData";
import { endpoints } from "../services/api";
import { Transaction } from "../types";
import { money, shortDate } from "../utils/format";

export const TransactionsPage = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(demoTransactions);
  const [selected, setSelected] = useState<Transaction | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    endpoints
      .transactions()
      .then((res) => setTransactions(res.data))
      .catch(() => undefined);
  }, []);

  const filtered = useMemo(
    () =>
      transactions.filter((item) =>
        [item.merchant, item.category, item.paymentMethod].join(" ").toLowerCase().includes(query.toLowerCase())
      ),
    [query, transactions]
  );

  return (
    <div className="space-y-5">
      <Card>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-bold">Transactions</h2>
            <p className="text-sm text-slate-500 dark:text-zinc-400">Click any row to open the transaction detail drawer.</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search merchant, category..." className="pl-10" />
          </div>
        </div>
      </Card>
      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-white/5 dark:text-zinc-400">
              <tr>
                <th className="px-5 py-3">Merchant</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Risk</th>
                <th className="px-5 py-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/10">
              {filtered.map((item) => (
                <tr key={item._id} onClick={() => setSelected(item)} className="cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 font-bold dark:bg-white/10">{item.merchant[0]}</span>
                      <div>
                        <p className="font-semibold">{item.merchant}</p>
                        <p className="text-xs text-slate-500">{item.status}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">{item.category}</td>
                  <td className="px-5 py-4">{shortDate(item.date)}</td>
                  <td className="px-5 py-4">{item.paymentMethod}</td>
                  <td className="px-5 py-4">
                    <Badge tone={item.isSuspicious ? "red" : item.riskScore > 40 ? "amber" : "green"}>{item.riskScore}/100</Badge>
                  </td>
                  <td className="px-5 py-4 text-right font-bold">{money(item.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <TransactionDrawer transaction={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

