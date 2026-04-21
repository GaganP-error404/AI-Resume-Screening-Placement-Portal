import { NavLink } from "react-router-dom";

const linksByRole = {
  STUDENT: [
    { to: "/student", label: "Dashboard" },
    { to: "/student/profile", label: "Profile" },
    { to: "/student/resume", label: "Resume Upload" },
    { to: "/jobs", label: "Browse Jobs" }
  ],
  RECRUITER: [
    { to: "/recruiter", label: "Dashboard" },
    { to: "/recruiter/jobs/new", label: "Post Job" },
    { to: "/jobs", label: "All Jobs" }
  ]
};

function Sidebar({ role }) {
  const links = linksByRole[role] ?? [{ to: "/jobs", label: "Jobs" }];

  return (
    <aside className="glass-panel rounded-3xl border border-white/60 p-5 shadow-glow">
      <p className="font-display text-lg font-bold text-ink">Workspace</p>
      <div className="mt-4 flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
