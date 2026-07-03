import { ArrowRight, BarChart3, Bot, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, Card } from "../components/ui";

export const Landing = () => (
  <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-zinc-950 dark:text-white">
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
      <Link to="/" className="flex items-center gap-3 font-bold">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-zinc-950">
          <Sparkles size={19} />
        </span>
        FinSense AI
      </Link>
      <div className="flex items-center gap-2">
        <Link to="/login">
          <Button variant="ghost">Login</Button>
        </Link>
        <Link to="/register">
          <Button>Start free</Button>
        </Link>
      </div>
    </header>
    <main className="mx-auto grid min-h-[calc(100vh-84px)] max-w-7xl items-center gap-10 px-6 pb-10 lg:grid-cols-[1fr_0.9fr]">
      <section>
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
          <Bot size={15} /> Smart Expense Tracker & Autonomous Financial Assistant
        </div>
        <h1 className="max-w-4xl text-5xl font-bold tracking-normal text-slate-950 dark:text-white md:text-7xl">FinSense AI</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-zinc-300">
          Track Indian wallet spends, detect risky payments, predict monthly cashflow, and receive practical AI guidance without connecting real banks or payment APIs.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/register">
            <Button className="h-12 px-5">
              Create workspace <ArrowRight size={18} />
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" className="h-12 px-5">
              View dashboard
            </Button>
          </Link>
        </div>
      </section>
      <section className="relative">
        <div className="grid gap-4">
          <Card className="bg-slate-950 text-white dark:bg-white dark:text-zinc-950">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm opacity-70">Monthly balance</p>
                <p className="mt-3 text-4xl font-bold">₹10,812</p>
              </div>
              <ShieldCheck className="text-emerald-400" />
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {["Food", "Rent", "UPI"].map((item, index) => (
                <div key={item} className="rounded-lg bg-white/10 p-3">
                  <p className="text-xs opacity-70">{item}</p>
                  <p className="mt-2 font-semibold">{index === 0 ? "On track" : index === 1 ? "92%" : "Protected"}</p>
                </div>
              ))}
            </div>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <BarChart3 className="text-blue-600" />
              <p className="mt-4 font-semibold">Predictive analytics</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">Forecast spending and budget runway.</p>
            </Card>
            <Card>
              <ShieldCheck className="text-emerald-600" />
              <p className="mt-4 font-semibold">Scam detection</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">Flag unusual merchants and late-night risks.</p>
            </Card>
          </div>
        </div>
      </section>
    </main>
  </div>
);

