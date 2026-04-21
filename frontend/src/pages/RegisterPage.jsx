import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RegisterForm from "../components/RegisterForm";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../layouts/AuthLayout";
import { getRoleHome } from "../utils/roleHome";

function RegisterPage() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleSubmit = async (payload) => {
    try {
      setError("");
      const response = await register(payload);
      navigate(getRoleHome(response.role));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout
      title="Create your portal account"
      subtitle="Register"
      footerText="Already registered?"
      footerLink="/login"
      footerLabel="Login here"
    >
      <RegisterForm onSubmit={handleSubmit} loading={loading} error={error} />
    </AuthLayout>
  );
}

export default RegisterPage;
