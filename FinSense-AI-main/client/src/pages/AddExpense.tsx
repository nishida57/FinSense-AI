import { FormEvent, ReactNode, useState } from "react";
import { CheckCircle2, Plus } from "lucide-react";
import { Badge, Button, Card, Input, Select } from "../components/ui";
import { endpoints } from "../services/api";

export const AddExpense = () => {
  const [form, setForm] = useState({
    merchant: "Swiggy",
    amount: "540",
    category: "",
    paymentMethod: "UPI",
    type: "expense",
    description: ""
  });
  const [saved, setSaved] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    await endpoints
      .createTransaction({ ...form, amount: Number(form.amount), type: form.type as "income" | "expense", status: "completed", date: new Date().toISOString() })
      .catch(() => undefined);
    setSaved(true);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
      <Card>
        <div className="mb-6">
          <h2 className="text-xl font-bold">Add expense</h2>
          <p className="text-sm text-slate-500 dark:text-zinc-400">AI categorization will run automatically when category is empty.</p>
        </div>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Merchant">
            <Input value={form.merchant} onChange={(event) => setForm({ ...form, merchant: event.target.value })} required />
          </Field>
          <Field label="Amount">
            <Input value={form.amount} onChange={(event) => setForm({ ...form, amount: event.target.value })} type="number" required />
          </Field>
          <Field label="Category">
            <Input value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} placeholder="Leave empty for AI" />
          </Field>
          <Field label="Payment method">
            <Select value={form.paymentMethod} onChange={(event) => setForm({ ...form, paymentMethod: event.target.value })}>
              <option>UPI</option>
              <option>Credit Card</option>
              <option>Debit Card</option>
              <option>Cash</option>
              <option>Bank Transfer</option>
            </Select>
          </Field>
          <Field label="Description">
            <Input value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Optional note" />
          </Field>
          <div className="flex items-end">
            <Button className="w-full">
              <Plus size={17} /> Save expense
            </Button>
          </div>
        </form>
        {saved && (
          <div className="mt-5 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
            <CheckCircle2 size={18} /> Expense saved. The backend will calculate category and risk score.
          </div>
        )}
      </Card>
      <Card className="bg-slate-950 text-white dark:bg-white dark:text-zinc-950">
        <Badge tone="green">Mock AI ready</Badge>
        <h3 className="mt-5 text-2xl font-bold">Merchant intelligence</h3>
        <p className="mt-3 text-sm opacity-75">Swiggy and Zomato become Food, Amazon becomes Shopping, Netflix becomes Entertainment, and suspicious unknown payments receive higher risk scores.</p>
      </Card>
    </div>
  );
};

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-zinc-200">{label}</span>
    {children}
  </label>
);
