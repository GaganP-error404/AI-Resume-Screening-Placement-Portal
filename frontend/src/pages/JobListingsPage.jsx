import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import { useAuth } from "../context/AuthContext";
import { applyToJob, getJobs } from "../services/jobService";

function JobListingsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await getJobs();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadJobs();
  }, []);

  const handleApply = async (jobId) => {
    try {
      setLoadingId(jobId);
      setError("");
      const response = await applyToJob(jobId);
      setMessage(response.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <section className="glass-panel rounded-[2rem] border border-white/60 p-8 shadow-glow">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-ember">Explore Roles</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-ink">Placement opportunities curated for modern teams</h1>
        <p className="mt-4 max-w-3xl text-slate-600">
          Browse recruiter-posted openings, inspect required skills, and evaluate ATS fit before applying.
        </p>
      </section>

      {message ? <p className="mt-6 rounded-2xl bg-teal-50 px-4 py-3 text-sm text-teal-700">{message}</p> : null}
      {error ? <p className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

      <div className="mt-6 grid gap-5">
        {jobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            canApply={user?.role === "STUDENT"}
            onApply={handleApply}
            applyLoading={loadingId === job.id}
          />
        ))}
      </div>
    </div>
  );
}

export default JobListingsPage;
