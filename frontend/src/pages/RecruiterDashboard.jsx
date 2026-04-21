import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRecruiterJobs } from "../services/recruiterService";

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await getRecruiterJobs();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadJobs();
  }, []);

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] border border-white/60 p-8 shadow-glow">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-dusk">Recruiter Dashboard</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-ink">Manage openings and candidate pipelines</h1>
        <p className="mt-4 max-w-3xl text-slate-600">
          Publish jobs, review applications, and inspect ranked candidates generated from ATS matching.
        </p>
        <Link
          to="/recruiter/jobs/new"
          className="mt-6 inline-flex rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white"
        >
          Post a new job
        </Link>
      </section>

      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

      <section className="grid gap-5">
        {jobs.map((job) => (
          <article key={job.id} className="glass-panel rounded-3xl border border-white/60 p-6 shadow-glow">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sea">{job.companyName}</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">{job.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{job.description}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/recruiter/ranking/${job.id}`}
                  className="rounded-2xl bg-dusk px-4 py-3 text-sm font-semibold text-white"
                >
                  View Ranked Candidates
                </Link>
              </div>
            </div>
          </article>
        ))}
        {!jobs.length && !error ? (
          <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
            No jobs posted yet. Create your first opening to begin screening candidates.
          </p>
        ) : null}
      </section>
    </div>
  );
}

export default RecruiterDashboard;
