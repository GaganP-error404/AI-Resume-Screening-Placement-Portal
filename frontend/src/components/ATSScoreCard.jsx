function ScorePill({ label, value, tone }) {
  return (
    <div className={`rounded-3xl px-4 py-4 ${tone}`}>
      <p className="text-xs uppercase tracking-[0.2em]">{label}</p>
      <p className="mt-2 font-display text-3xl font-bold">{value}%</p>
    </div>
  );
}

function ATSScoreCard({ data }) {
  return (
    <section className="glass-panel rounded-3xl border border-white/60 p-6 shadow-glow">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-dusk">ATS Analysis</p>
      <h2 className="mt-2 font-display text-3xl font-bold text-ink">{data.jobTitle}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <ScorePill label="Overall" value={data.overallScore} tone="bg-slate-900 text-white" />
        <ScorePill label="Skills" value={data.skillScore} tone="bg-orange-50 text-orange-700" />
        <ScorePill label="Experience" value={data.experienceScore} tone="bg-teal-50 text-teal-700" />
        <ScorePill label="Education" value={data.educationScore} tone="bg-blue-50 text-blue-700" />
        <ScorePill label="Projects" value={data.projectScore} tone="bg-violet-50 text-violet-700" />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-teal-50 p-5">
          <p className="font-display text-xl font-bold text-teal-900">Matched Skills</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.matchedSkills.length ? (
              data.matchedSkills.map((skill) => (
                <span key={skill} className="rounded-full bg-white px-3 py-2 text-sm font-medium text-teal-800">
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-sm text-teal-700">No matching skills found yet.</span>
            )}
          </div>
        </div>
        <div className="rounded-3xl bg-orange-50 p-5">
          <p className="font-display text-xl font-bold text-orange-900">Missing Skills</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {data.missingSkills.length ? (
              data.missingSkills.map((skill) => (
                <span key={skill} className="rounded-full bg-white px-3 py-2 text-sm font-medium text-orange-800">
                  {skill}
                </span>
              ))
            ) : (
              <span className="text-sm text-orange-700">No major gaps detected.</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ATSScoreCard;
