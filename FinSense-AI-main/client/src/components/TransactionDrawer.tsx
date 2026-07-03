import { AlertTriangle, Calendar, CreditCard, ShieldCheck, X } from "lucide-react";
import { ReactNode } from "react";
import { Transaction } from "../types";
import { money, shortDate } from "../utils/format";
import { Badge, Button } from "./ui";

/** AI note messages for different transaction risk levels */
const AI_NOTES = {
  suspicious: "This payment has unusual size and merchant behavior. Verify the recipient before repeating this transaction.",
  safe: "This payment fits your regular spending pattern and has a low risk profile."
};

/**
 * TransactionDrawer component displays detailed transaction information in a side drawer.
 * Shows transaction amount, category, payment method, risk assessment, and AI-generated notes.
 * Drawer slides in from the right and includes a semi-transparent backdrop overlay.
 */
export const TransactionDrawer = ({ transaction, onClose }: { transaction: Transaction | null; onClose: () => void }) => (
  <div className={`fixed inset-0 z-50 ${transaction ? "pointer-events-auto" : "pointer-events-none"}`}>
    <div className={`absolute inset-0 bg-slate-950/30 backdrop-blur-sm transition-opacity ${transaction ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
    <aside
      className={`absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl transition-transform dark:border-white/10 dark:bg-zinc-950 ${
        transaction ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {transaction && (
        <>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-zinc-400">Transaction detail</p>
              <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{transaction.merchant}</h2>
            </div>
            <Button variant="ghost" className="h-10 w-10 px-0" onClick={onClose} aria-label="Close transaction drawer">
              <X size={18} />
            </Button>
          </div>
          <div className="mt-8 rounded-lg bg-slate-950 p-6 text-white">
            <p className="text-sm text-white/70">Amount</p>
            <p className="mt-2 text-4xl font-bold">{money(transaction.amount)}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge tone={transaction.isSuspicious ? "red" : "green"}>{transaction.isSuspicious ? "Suspicious" : "Protected"}</Badge>
              <Badge tone="blue">{transaction.category}</Badge>
            </div>
          </div>
          <div className="mt-6 space-y-4 text-sm">
            <Detail icon={<Calendar size={18} />} label="Date" value={shortDate(transaction.date)} />
            <Detail icon={<CreditCard size={18} />} label="Payment method" value={transaction.paymentMethod} />
            <Detail icon={transaction.isSuspicious ? <AlertTriangle size={18} /> : <ShieldCheck size={18} />} label="Risk score" value={`${transaction.riskScore}/100`} />
          </div>
          <div className="mt-6 rounded-lg border border-slate-200 p-4 dark:border-white/10">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">AI note</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
              {transaction.isSuspicious ? AI_NOTES.suspicious : AI_NOTES.safe}
            </p>
          </div>
        </>
      )}
    </aside>
  </div>
);

const Detail = ({ icon, label, value }: { icon: ReactNode; label: string; value: string }) => (
  <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-4 dark:border-white/10">
    <div className="text-slate-500">{icon}</div>
    <div>
      <p className="text-slate-500 dark:text-zinc-400">{label}</p>
      <p className="font-semibold text-slate-950 dark:text-white">{value}</p>
    </div>
  </div>
);
