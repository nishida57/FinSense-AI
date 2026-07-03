import {
  AlertTriangle,
  BarChart3,
  Bell,
  Bot,
  ClipboardList,
  Command,
  CreditCard,
  FileText,
  Flag,
  Gauge,
  Home,
  LogOut,
  Menu,
  Moon,
  PiggyBank,
  Plus,
  ScanLine,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  Sun,
  Target,
  User,
  WalletCards,
  X
} from "lucide-react";
import { ReactNode, useEffect, useMemo, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Button } from "./ui";

/**
 * Navigation menu items for the main application.
 * Organized by feature domain for better maintainability.
 * Icons from lucide-react library.
 */
const navItems = [
  // Core dashboard
  { to: "/dashboard", label: "Dashboard", icon: Home },
  
  // Transaction management
  { to: "/transactions", label: "Transactions", icon: CreditCard },
  { to: "/add-expense", label: "Add Expense", icon: Plus },
  { to: "/receipt-scanner", label: "Receipt Scanner", icon: ScanLine },
  { to: "/cash-expense", label: "Cash Entry", icon: WalletCards },
  
  // Financial analytics and planning
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/budget-planner", label: "Budgets", icon: ClipboardList },
  { to: "/savings-goals", label: "Goals", icon: Target },
  { to: "/financial-health", label: "Health", icon: Gauge },
  
  // AI-powered features
  { to: "/ai-assistant", label: "AI Assistant", icon: Bot },
  { to: "/ai-insights", label: "AI Insights", icon: Sparkles },
  { to: "/spending-predictions", label: "Predictions", icon: PiggyBank },
  
  // Security and reporting
  { to: "/scam-detection", label: "Scam Detection", icon: ShieldAlert },
  { to: "/reports", label: "Reports", icon: FileText },
  
  // User settings
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings }
];

export const AppLayout = () => {
  const [open, setOpen] = useState(false);
  const [palette, setPalette] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("finsense_theme") === "dark");
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("finsense_theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPalette(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const title = useMemo(() => navItems.find((item) => location.pathname.startsWith(item.to))?.label || "FinSense AI", [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950 dark:bg-zinc-950 dark:text-white">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-72">
        <Topbar title={title} onMenu={() => setOpen(true)} onPalette={() => setPalette(true)} dark={dark} setDark={setDark} />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
      <Link
        to="/add-expense"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl hover:-translate-y-1 hover:bg-emerald-600"
        aria-label="Quick add expense"
      >
        <Plus />
      </Link>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  );
};

const Sidebar = ({ open, onClose }: { open: boolean; onClose: () => void }) => (
  <>
    <div className={`fixed inset-0 z-40 bg-slate-950/40 lg:hidden ${open ? "block" : "hidden"}`} onClick={onClose} />
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur dark:border-white/10 dark:bg-zinc-950/95 lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      } transition-transform`}
    >
      <div className="flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-zinc-950">
            <Sparkles size={20} />
          </div>
          <div>
            <p className="font-bold">FinSense AI</p>
            <p className="text-xs text-slate-500">Autonomous finance</p>
          </div>
        </Link>
        <Button variant="ghost" className="h-9 w-9 px-0 lg:hidden" onClick={onClose} aria-label="Close menu">
          <X size={18} />
        </Button>
      </div>
      <nav className="mt-6 flex-1 space-y-1 overflow-y-auto pr-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                isActive
                  ? "bg-slate-950 text-white dark:bg-white dark:text-zinc-950"
                  : "text-slate-600 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-white/10"
              }`
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  </>
);

const Topbar = ({
  title,
  onMenu,
  onPalette,
  dark,
  setDark
}: {
  title: string;
  onMenu: () => void;
  onPalette: () => void;
  dark: boolean;
  setDark: (value: boolean) => void;
}) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/88 backdrop-blur dark:border-white/10 dark:bg-zinc-950/86">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" className="h-10 w-10 px-0 lg:hidden" onClick={onMenu} aria-label="Open menu">
          <Menu size={20} />
        </Button>
        <div className="min-w-0">
          <p className="text-xs text-slate-500 dark:text-zinc-400">Home / {title}</p>
          <h1 className="truncate text-lg font-bold text-slate-950 dark:text-white">{title}</h1>
        </div>
        <button
          onClick={onPalette}
          className="ml-auto hidden h-10 min-w-[280px] items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 text-left text-sm text-slate-500 hover:bg-white dark:border-white/10 dark:bg-white/5 md:flex"
        >
          <Search size={17} />
          Search or jump...
          <span className="ml-auto inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-xs dark:border-white/10 dark:bg-zinc-900">
            <Command size={12} /> K
          </span>
        </button>
        <Button variant="ghost" className="h-10 w-10 px-0" onClick={() => setDark(!dark)} aria-label="Toggle dark mode">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
        <Button variant="ghost" className="h-10 w-10 px-0" onClick={() => navigate("/notifications")} aria-label="Notifications">
          <Bell size={18} />
        </Button>
        <div className="group relative">
          <button className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 dark:border-white/10 dark:bg-zinc-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">{user?.name?.[0] || "F"}</span>
            <span className="hidden text-sm font-semibold sm:block">{user?.name || "FinSense User"}</span>
          </button>
          <div className="invisible absolute right-0 mt-2 w-44 rounded-lg border border-slate-200 bg-white p-2 opacity-0 shadow-soft group-hover:visible group-hover:opacity-100 dark:border-white/10 dark:bg-zinc-900">
            <button onClick={() => navigate("/profile")} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-white/10">
              <User size={16} /> Profile
            </button>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const CommandPalette = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const filtered = navItems.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-slate-950/40 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="mx-auto mt-20 max-w-xl rounded-lg border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/10 dark:bg-zinc-950" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-2 border-b border-slate-200 px-2 pb-3 dark:border-white/10">
          <Search size={18} className="text-slate-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} autoFocus placeholder="Search pages, tools, reports..." className="w-full bg-transparent text-sm outline-none" />
        </div>
        <div className="mt-2 max-h-80 overflow-y-auto">
          {filtered.map((item) => (
            <button
              key={item.to}
              onClick={() => {
                navigate(item.to);
                onClose();
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <item.icon size={17} />
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const EmptyState = ({ icon, title, message, action }: { icon: ReactNode; title: string; message: string; action?: ReactNode }) => (
  <div className="rounded-lg border border-dashed border-slate-300 bg-white/60 p-8 text-center dark:border-white/10 dark:bg-white/5">
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-white">{icon}</div>
    <h3 className="mt-4 font-semibold text-slate-950 dark:text-white">{title}</h3>
    <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-zinc-400">{message}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

