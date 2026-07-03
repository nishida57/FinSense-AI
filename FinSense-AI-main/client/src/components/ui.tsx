import { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { cn } from "../utils/cn";

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "rounded-lg border border-slate-200/80 bg-white/90 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-zinc-950/82",
      className
    )}
    {...props}
  />
);

/**
 * Button component with three style variants.
 * Variants:
 * - "primary" (default): Solid dark button with white text, primary action style
 * - "secondary": Bordered button with subtle background, alternative actions
 * - "ghost": Transparent button, used for less prominent actions
 * All variants include hover animation (-translate-y-0.5) and focus ring styling.
 */
export const Button = ({ className, variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) => (
  <button
    className={cn(
      "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold outline-none ring-offset-2 hover:-translate-y-0.5 focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-60",
      variant === "primary" && "bg-ink text-white shadow-sm hover:bg-slate-800 dark:bg-white dark:text-zinc-950",
      variant === "secondary" && "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-white/10 dark:bg-zinc-900 dark:text-white",
      variant === "ghost" && "text-slate-600 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-white/10",
      className
    )}
    {...props}
  />
);

export const Input = ({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-zinc-900 dark:text-white dark:focus:ring-indigo-500/20",
      className
    )}
    {...props}
  />
);

export const Select = ({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    className={cn(
      "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-zinc-900 dark:text-white",
      className
    )}
    {...props}
  />
);

export const Badge = ({ children, tone = "slate" }: { children: ReactNode; tone?: "slate" | "green" | "red" | "blue" | "amber" }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
      tone === "slate" && "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-zinc-200",
      tone === "green" && "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
      tone === "red" && "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
      tone === "blue" && "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
      tone === "amber" && "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
    )}
  >
    {children}
  </span>
);

export const Stat = ({ label, value, meta, icon }: { label: string; value: string; meta?: string; icon?: ReactNode }) => (
  <Card className="min-h-[132px]">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm text-slate-500 dark:text-zinc-400">{label}</p>
        <p className="mt-3 text-2xl font-bold tracking-normal text-slate-950 dark:text-white">{value}</p>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-white">{icon}</div>
    </div>
    {meta && <p className="mt-3 text-sm text-slate-500 dark:text-zinc-400">{meta}</p>}
  </Card>
);

export const Skeleton = ({ className }: { className?: string }) => <div className={cn("animate-pulse rounded-lg bg-slate-200 dark:bg-white/10", className)} />;

export const Progress = ({ value, tone = "blue" }: { value: number; tone?: "blue" | "green" | "amber" | "red" }) => (
  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
    <div
      className={cn("h-full rounded-full", tone === "blue" && "bg-blue-500", tone === "green" && "bg-emerald-500", tone === "amber" && "bg-amber-500", tone === "red" && "bg-rose-500")}
      style={{ width: `${Math.min(value, 100)}%` }}
    />
  </div>
);
