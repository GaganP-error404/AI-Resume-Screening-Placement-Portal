import { useState } from "react";

function ResumeUpload({ onUpload, loading, message, error }) {
  const [file, setFile] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (file) {
      await onUpload(file);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-3xl border border-white/60 p-6 shadow-glow">
      <p className="font-display text-2xl font-bold text-ink">Upload Resume PDF</p>
      <p className="mt-2 text-sm text-slate-600">
        The backend stores the file locally, extracts text with PDFBox, and updates resume insights automatically.
      </p>
      <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
        <span className="font-medium text-slate-700">{file ? file.name : "Choose a PDF resume file"}</span>
        <span className="mt-2 text-sm text-slate-500">Max size 10MB</span>
        <input
          type="file"
          accept="application/pdf"
          className="hidden"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
        />
      </label>
      {message ? <p className="mt-4 rounded-2xl bg-teal-50 px-4 py-3 text-sm text-teal-700">{message}</p> : null}
      {error ? <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}
      <button
        type="submit"
        disabled={loading || !file}
        className="mt-6 rounded-2xl bg-sea px-5 py-3 font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Uploading..." : "Upload Resume"}
      </button>
    </form>
  );
}

export default ResumeUpload;
