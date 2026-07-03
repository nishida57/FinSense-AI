import { FormEvent, ReactNode, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, Mail, Sparkles, User } from "lucide-react";
import { Button, Card, Input } from "../components/ui";
import { useAuth } from "../hooks/useAuth";

const AuthFrame = ({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) => (
  <div className="grid min-h-screen bg-slate-50 px-4 py-8 dark:bg-zinc-950 lg:grid-cols-[0.95fr_1.05fr]">
    <div className="hidden rounded-lg bg-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
      <Link to="/" className="flex items-center gap-3 font-bold">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-zinc-950">
          <Sparkles size={18} />
        </span>
        FinSense AI
      </Link>
      <div>
        <p className="max-w-xl text-4xl font-bold leading-tight">Premium finance intelligence for everyday Indian spending.</p>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {["Mock AI", "JWT Auth", "MongoDB"].map((item) => (
            <div key={item} className="rounded-lg bg-white/10 p-4 text-sm font-semibold">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-md">
        <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-white">
          <ArrowLeft size={16} /> Back
        </Link>
        <h1 className="text-2xl font-bold text-slate-950 dark:text-white">{title}</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">{subtitle}</p>
        {children}
      </Card>
    </div>
  </div>
);

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch {
      setError("Unable to login. Check credentials and ensure the API is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFrame title="Welcome back" subtitle="Login to your AI-powered finance workspace.">
      <form onSubmit={submit} className="mt-6 space-y-4">
        <LabeledInput icon={<Mail size={17} />} label="Email" value={email} onChange={setEmail} type="email" />
        <LabeledInput icon={<Lock size={17} />} label="Password" value={password} onChange={setPassword} type="password" />
        {error && <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
        <Button className="w-full" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </Button>
      </form>
      <div className="mt-5 flex items-center justify-between text-sm">
        <Link className="font-semibold text-indigo-600" to="/forgot-password">
          Forgot password?
        </Link>
        <Link className="font-semibold text-indigo-600" to="/register">
          Create account
        </Link>
      </div>
    </AuthFrame>
  );
};

export const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await register(form.name, form.email, form.password);
      navigate("/dashboard");
    } catch {
      setError("Registration failed. Use a new email and ensure MongoDB/API are running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFrame title="Create account" subtitle="New accounts receive realistic Indian demo transactions.">
      <form onSubmit={submit} className="mt-6 space-y-4">
        <LabeledInput icon={<User size={17} />} label="Name" value={form.name} onChange={(name) => setForm({ ...form, name })} />
        <LabeledInput icon={<Mail size={17} />} label="Email" value={form.email} onChange={(email) => setForm({ ...form, email })} type="email" />
        <LabeledInput icon={<Lock size={17} />} label="Password" value={form.password} onChange={(password) => setForm({ ...form, password })} type="password" />
        {error && <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
        <Button className="w-full" disabled={loading}>
          {loading ? "Creating..." : "Register"}
        </Button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link className="font-semibold text-indigo-600" to="/login">
          Login
        </Link>
      </p>
    </AuthFrame>
  );
};

export const ForgotPassword = () => (
  <AuthFrame title="Reset password" subtitle="Mock reset flow for the demo application.">
    <form className="mt-6 space-y-4" onSubmit={(event) => event.preventDefault()}>
      <LabeledInput icon={<Mail size={17} />} label="Email" value="" onChange={() => undefined} type="email" />
      <Button className="w-full">Send reset link</Button>
      <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">Password reset email delivery is ready to connect later.</p>
    </form>
  </AuthFrame>
);

const LabeledInput = ({ label, value, onChange, type = "text", icon }: { label: string; value: string; onChange: (value: string) => void; type?: string; icon: ReactNode }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-zinc-200">{label}</span>
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>
      <Input value={value} onChange={(event) => onChange(event.target.value)} type={type} required className="pl-10" />
    </div>
  </label>
);
