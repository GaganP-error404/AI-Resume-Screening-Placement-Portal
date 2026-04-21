import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CandidateTable from "../components/CandidateTable";
import { getRankedApplicants } from "../services/recruiterService";

function CandidateRankingPage() {
  const { jobId } = useParams();
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRankings = async () => {
      try {
        const data = await getRankedApplicants(jobId);
        setRows(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadRankings();
  }, [jobId]);

  if (error) {
    return <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>;
  }

  return (
    <div className="space-y-5">
      <section className="glass-panel rounded-[2rem] border border-white/60 p-8 shadow-glow">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sea">Candidate Ranking</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink">Ranked applicants for job #{jobId}</h1>
        <p className="mt-3 max-w-3xl text-slate-600">
          Applicants are ordered by matching score generated from skills, experience, education, and project relevance.
        </p>
      </section>
      <CandidateTable rows={rows} />
    </div>
  );
}

export default CandidateRankingPage;
