import { useState } from "react";
import ResumeUpload from "../components/ResumeUpload";
import { uploadResume } from "../services/studentService";

function ResumeUploadPage() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (file) => {
    try {
      setLoading(true);
      setError("");
      setMessage("");
      const response = await uploadResume(file);
      setMessage(`Resume uploaded successfully. File stored at ${response.resumeUrl}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return <ResumeUpload onUpload={handleUpload} loading={loading} message={message} error={error} />;
}

export default ResumeUploadPage;
