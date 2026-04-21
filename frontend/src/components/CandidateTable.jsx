function CandidateTable({ rows }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/80 shadow-glow">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="px-4 py-4">Rank</th>
              <th className="px-4 py-4">Candidate</th>
              <th className="px-4 py-4">College</th>
              <th className="px-4 py-4">Branch</th>
              <th className="px-4 py-4">CGPA</th>
              <th className="px-4 py-4">Score</th>
              <th className="px-4 py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.applicant.applicationId} className="border-t border-slate-100">
                <td className="px-4 py-4 font-semibold text-slate-900">{row.rank}</td>
                <td className="px-4 py-4">
                  <p className="font-medium text-slate-900">{row.applicant.studentName}</p>
                  <p className="text-xs text-slate-500">{row.applicant.email}</p>
                </td>
                <td className="px-4 py-4 text-slate-700">{row.applicant.college}</td>
                <td className="px-4 py-4 text-slate-700">{row.applicant.branch}</td>
                <td className="px-4 py-4 text-slate-700">{row.applicant.cgpa}</td>
                <td className="px-4 py-4 font-semibold text-sea">{row.applicant.matchingScore}%</td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700">
                    {row.applicant.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CandidateTable;
