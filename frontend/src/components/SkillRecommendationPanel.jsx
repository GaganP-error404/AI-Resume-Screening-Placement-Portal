function SkillRecommendationPanel({ data }) {
  return (
    <section className="glass-panel rounded-3xl border border-white/60 p-6 shadow-glow">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-sea">Improvement Plan</p>
      <h3 className="mt-2 font-display text-2xl font-bold text-ink">Skill Recommendations</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{data.summary}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-orange-50 p-5">
          <p className="font-semibold text-orange-900">Missing Skills</p>
          <ul className="mt-3 space-y-2 text-sm text-orange-700">
            {data.missingSkills.map((skill) => (
              <li key={skill}>- {skill}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-teal-50 p-5">
          <p className="font-semibold text-teal-900">Recommended Learning Topics</p>
          <ul className="mt-3 space-y-2 text-sm text-teal-700">
            {data.recommendedLearningTopics.map((topic) => (
              <li key={topic}>- {topic}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default SkillRecommendationPanel;
