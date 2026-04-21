import api, { unwrap } from "./api";

export function loginRequest(payload) {
  return unwrap(api.post("/api/auth/login", payload));
}

export function registerRequest(payload) {
  return unwrap(api.post("/api/auth/register", payload));
}
