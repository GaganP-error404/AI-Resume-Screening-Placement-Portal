import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createJob } from "../services/recruiterService";

function RecruiterJobPostPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    requiredSkills: "",
    minExperience: 0,
    location: "",
    salary: 0
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]:
        event.target.name === "minExperience" || event.target.name === "salary"
          ? Number(event.target.value)
          : event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setSaving(true);
      setError("");
      await createJob(form);
      navigate("/recruiter");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="glass-panel rounded-[2rem] border border-white/60 p-8 shadow-glow">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sea">Job Creation</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink">Post a new opportunity</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Title</label>
          <input name="title" value={form.title} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 px-4 py-3" required />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Location</label>
          <input name="location" value={form.location} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 px-4 py-3" required />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="5"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            required
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium text-slate-700">Required Skills</label>
          <input
            name="requiredSkills"
            value={form.requiredSkills}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            placeholder="Java, Spring Boot, PostgreSQL, React"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Minimum Experience</label>
          <input
            name="minExperience"
            type="number"
            min="0"
            value={form.minExperience}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Salary</label>
          <input
            name="salary"
            type="number"
            min="0"
            value={form.salary}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            required
          />
        </div>
        {error ? <p className="md:col-span-2 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}
        <div className="md:col-span-2">
          <button type="submit" disabled={saving} className="rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white">
            {saving ? "Publishing..." : "Publish Job"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default RecruiterJobPostPage;
