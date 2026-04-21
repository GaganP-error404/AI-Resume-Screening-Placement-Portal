import api, { unwrap } from "./api";

export function getStudentProfile() {
  return unwrap(api.get("/api/student/profile"));
}

export function updateStudentProfile(payload) {
  return unwrap(api.put("/api/student/profile", payload));
}

export function uploadResume(file) {
  const formData = new FormData();
  formData.append("file", file);
  return unwrap(
    api.post("/api/student/upload-resume", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })
  );
}

export function getAtsScore(jobId) {
  return unwrap(api.get(`/api/student/ats-score/${jobId}`));
}

export function getRecommendations(jobId) {
  return unwrap(api.get(`/api/student/recommendations/${jobId}`));
}

export function getInterviewQuestions(jobId) {
  return unwrap(api.get(`/api/student/interview-questions/${jobId}`));
}
