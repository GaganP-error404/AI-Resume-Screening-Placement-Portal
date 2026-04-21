function InterviewQuestionList({ data }) {
  return (
    <section className="glass-panel rounded-3xl border border-white/60 p-6 shadow-glow">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-dusk">Preparation</p>
      <h3 className="mt-2 font-display text-2xl font-bold text-ink">Interview Questions</h3>
      <div className="mt-5 space-y-3">
        {data.questions.map((question, index) => (
          <div key={question} className="rounded-3xl bg-slate-50 p-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Question {index + 1}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{question}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default InterviewQuestionList;
