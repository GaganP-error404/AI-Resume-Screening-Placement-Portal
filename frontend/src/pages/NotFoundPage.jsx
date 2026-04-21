import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-4xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.4em] text-ember">404</p>
      <h1 className="mt-4 font-display text-6xl font-bold text-ink">Page not found</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        The route you requested does not exist in this portal. Head back to job listings or your dashboard.
      </p>
      <Link to="/jobs" className="mt-8 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">
        Return to jobs
      </Link>
    </div>
  );
}

export default NotFoundPage;
