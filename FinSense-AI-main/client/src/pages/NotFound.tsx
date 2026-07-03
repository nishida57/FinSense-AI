import { Link } from "react-router-dom";
import { Button, Card } from "../components/ui";

export const NotFound = () => (
  <div className="grid min-h-screen place-items-center bg-slate-50 p-6 dark:bg-zinc-950">
    <Card className="max-w-md text-center">
      <p className="text-6xl font-bold text-slate-950 dark:text-white">404</p>
      <h1 className="mt-4 text-xl font-bold">Page not found</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">The financial trail went cold.</p>
      <Link to="/dashboard" className="mt-6 inline-block">
        <Button>Back to dashboard</Button>
      </Link>
    </Card>
  </div>
);

