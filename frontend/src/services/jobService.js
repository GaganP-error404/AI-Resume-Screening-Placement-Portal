import api, { unwrap } from "./api";

export function getJobs() {
  return unwrap(api.get("/api/jobs"));
}

export function getJobById(id) {
  return unwrap(api.get(`/api/jobs/${id}`));
}

export function applyToJob(id) {
  return unwrap(api.post(`/api/jobs/${id}/apply`));
}
