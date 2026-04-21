import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/roleHome";

function JobCard({ job, canApply, onApply, applyLoading }) {
  return (
    <article className="glass-panel rounded-3xl border border-white/60 p-6 shadow-glow transition hover:-translate-y-1">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sea">{job.companyName}</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-ink">{job.title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{job.description}</p>
        </div>
        <div className="rounded-2xl bg-slate-900 px-4 py-3 text-right text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Salary</p>
          <p className="mt-1 text-lg font-semibold">{formatCurrency(job.salary)}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {job.requiredSkills.split(",").map((skill) => (
          <span key={skill} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700">
            {skill.trim()}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-600">
        <span className="rounded-full bg-orange-50 px-3 py-2 text-orange-700">{job.location}</span>
        <span className="rounded-full bg-teal-50 px-3 py-2 text-teal-700">
          Min Experience: {job.minExperience} years
        </span>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to={`/student/ats/${job.id}`}
          className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          View ATS Fit
        </Link>
        {canApply ? (
          <button
            type="button"
            onClick={() => onApply(job.id)}
            disabled={applyLoading}
            className="rounded-2xl bg-ember px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:opacity-60"
          >
            {applyLoading ? "Applying..." : "Apply Now"}
          </button>
        ) : null}
      </div>
    </article>
  );
}

export default JobCard;
