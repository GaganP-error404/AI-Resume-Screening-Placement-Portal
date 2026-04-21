import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";
import { useAuth } from "../context/AuthContext";
import { applyToJob, getJobs } from "../services/jobService";
import { getStudentProfile } from "../services/studentService";

function StudentDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [applyLoadingId, setApplyLoadingId] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [profileData, jobData] = await Promise.all([getStudentProfile(), getJobs()]);
        setProfile(profileData);
        setJobs(jobData);
      } catch (err) {
        setError(err.message);
      }
    };
    load();
  }, []);

  const handleApply = async (jobId) => {
    try {
      setApplyLoadingId(jobId);
      setError("");
      setMessage("");
      const response = await applyToJob(jobId);
      setMessage(response.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setApplyLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] border border-white/60 p-8 shadow-glow">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sea">Student Dashboard</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-ink">Welcome, {user?.fullName}</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Track your placement readiness, keep your profile fresh, and explore jobs that align with your skills.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-slate-900 p-5 text-white">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Current ATS</p>
            <p className="mt-2 font-display text-4xl font-bold">{profile?.atsScore ?? 0}%</p>
          </div>
          <div className="rounded-3xl bg-orange-50 p-5 text-orange-900">
            <p className="text-xs uppercase tracking-[0.2em]">College</p>
            <p className="mt-2 text-lg font-semibold">{profile?.college ?? "Update profile"}</p>
          </div>
          <div className="rounded-3xl bg-teal-50 p-5 text-teal-900">
            <p className="text-xs uppercase tracking-[0.2em]">Branch</p>
            <p className="mt-2 text-lg font-semibold">{profile?.branch ?? "Update profile"}</p>
          </div>
        </div>
      </section>

      {message ? <p className="rounded-2xl bg-teal-50 px-4 py-3 text-sm text-teal-700">{message}</p> : null}
      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}

      <section className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-dusk">Open Roles</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-ink">Recommended jobs for you</h2>
        </div>
        <div className="grid gap-5">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              canApply
              onApply={handleApply}
              applyLoading={applyLoadingId === job.id}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default StudentDashboard;
