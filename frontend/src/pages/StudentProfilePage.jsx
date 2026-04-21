import { useEffect, useState } from "react";
import { getStudentProfile, updateStudentProfile } from "../services/studentService";

function StudentProfilePage() {
  const [form, setForm] = useState({
    college: "",
    branch: "",
    year: 1,
    cgpa: 0
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await getStudentProfile();
        setForm({
          college: profile.college ?? "",
          branch: profile.branch ?? "",
          year: profile.year ?? 1,
          cgpa: profile.cgpa ?? 0
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.name === "year" || event.target.name === "cgpa"
        ? Number(event.target.value)
        : event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setSaving(true);
      setMessage("");
      setError("");
      await updateStudentProfile(form);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-slate-600">Loading profile...</p>;
  }

  return (
    <section className="glass-panel rounded-[2rem] border border-white/60 p-8 shadow-glow">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sea">Profile</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink">Student Profile</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">College</label>
          <input
            name="college"
            value={form.college}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Branch</label>
          <input
            name="branch"
            value={form.branch}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Year</label>
          <input
            name="year"
            type="number"
            min="1"
            max="8"
            value={form.year}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">CGPA</label>
          <input
            name="cgpa"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={form.cgpa}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3"
            required
          />
        </div>
        <div className="md:col-span-2">
          {message ? <p className="rounded-2xl bg-teal-50 px-4 py-3 text-sm text-teal-700">{message}</p> : null}
          {error ? <p className="mt-3 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p> : null}
          <button
            type="submit"
            disabled={saving}
            className="mt-4 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentProfilePage;
