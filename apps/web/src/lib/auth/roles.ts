const ADMIN_EMAILS = (process.env.ADMIN_EMAILS ?? "")
  .split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export function resolveRole(email: string): "user" | "admin" {
  return ADMIN_EMAILS.includes(email.toLowerCase()) ? "admin" : "user";
}
