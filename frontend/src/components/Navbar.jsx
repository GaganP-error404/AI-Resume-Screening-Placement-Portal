import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getRoleHome } from "../utils/roleHome";

function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/40 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to={isAuthenticated ? getRoleHome(user?.role) : "/jobs"} className="font-display text-xl font-bold text-ink">
          AI Resume Screening Portal
        </Link>
        <nav className="flex items-center gap-3">
          <Link to="/jobs" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
            Jobs
          </Link>
          {isAuthenticated ? (
            <>
              <span className="hidden rounded-full bg-slate-900 px-4 py-2 text-sm text-white sm:inline-flex">
                {user?.fullName} | {user?.role}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-ember px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
                Login
              </Link>
              <Link to="/register" className="rounded-full bg-dusk px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
