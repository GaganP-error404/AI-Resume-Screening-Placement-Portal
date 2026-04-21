import { Link } from "react-router-dom";

function AuthLayout({ title, subtitle, children, footerText, footerLink, footerLabel }) {
  return (
    <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-4 py-12 lg:grid-cols-[1.2fr_0.8fr]">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sea">Campus Hiring Intelligence</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-tight text-ink">
          Build career momentum with AI-powered resume screening and placement visibility.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Students can upload resumes, track ATS fit, and prepare for interviews. Recruiters can publish roles,
          review ranked candidates, and move faster with data-backed screening.
        </p>
      </section>

      <section className="glass-panel rounded-[2rem] border border-white/60 p-8 shadow-glow">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-dusk">{subtitle}</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink">{title}</h2>
        <div className="mt-6">{children}</div>
        <p className="mt-6 text-sm text-slate-600">
          {footerText}{" "}
          <Link to={footerLink} className="font-semibold text-dusk">
            {footerLabel}
          </Link>
        </p>
      </section>
    </div>
  );
}

export default AuthLayout;
