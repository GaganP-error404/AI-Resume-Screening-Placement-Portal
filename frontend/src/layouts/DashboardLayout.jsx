import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

function DashboardLayout() {
  const { user } = useAuth();

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[260px_1fr]">
      <Sidebar role={user?.role} />
      <main className="space-y-6">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
