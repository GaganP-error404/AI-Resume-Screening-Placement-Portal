import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../layouts/AuthLayout";
import { getRoleHome } from "../utils/roleHome";

function LoginPage() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (payload) => {
    try {
      setError("");
      const response = await login(payload);
      navigate(getRoleHome(response.role));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Login"
      footerText="Need an account?"
      footerLink="/register"
      footerLabel="Register here"
    >
      <LoginForm onSubmit={handleSubmit} loading={loading} error={error} />
    </AuthLayout>
  );
}

export default LoginPage;
