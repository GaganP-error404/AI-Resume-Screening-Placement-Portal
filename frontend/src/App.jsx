import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import ATSScorePage from "./pages/ATSScorePage";
import CandidateRankingPage from "./pages/CandidateRankingPage";
import JobListingsPage from "./pages/JobListingsPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import RecruiterJobPostPage from "./pages/RecruiterJobPostPage";
import RegisterPage from "./pages/RegisterPage";
import ResumeUploadPage from "./pages/ResumeUploadPage";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProfilePage from "./pages/StudentProfilePage";

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/jobs" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/jobs" element={<JobListingsPage />} />

        <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/student" element={<StudentDashboard />} />
            <Route path="/student/profile" element={<StudentProfilePage />} />
            <Route path="/student/resume" element={<ResumeUploadPage />} />
            <Route path="/student/ats/:jobId" element={<ATSScorePage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["RECRUITER"]} />}>
          <Route element={<DashboardLayout />}>
            <Route path="/recruiter" element={<RecruiterDashboard />} />
            <Route path="/recruiter/jobs/new" element={<RecruiterJobPostPage />} />
            <Route path="/recruiter/ranking/:jobId" element={<CandidateRankingPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
