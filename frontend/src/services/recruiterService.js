import api, { unwrap } from "./api";

export function createJob(payload) {
  return unwrap(api.post("/api/recruiter/jobs", payload));
}

export function getRecruiterJobs() {
  return unwrap(api.get("/api/recruiter/jobs"));
}

export function getJobApplicants(jobId) {
  return unwrap(api.get(`/api/recruiter/job/${jobId}/applicants`));
}

export function getRankedApplicants(jobId) {
  return unwrap(api.get(`/api/recruiter/job/${jobId}/ranked`));
}
