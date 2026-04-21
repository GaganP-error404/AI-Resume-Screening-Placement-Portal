export function getRoleHome(role) {
  if (role === "STUDENT") {
    return "/student";
  }
  if (role === "RECRUITER") {
    return "/recruiter";
  }
  return "/jobs";
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value ?? 0);
}
