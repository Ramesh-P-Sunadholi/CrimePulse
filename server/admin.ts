export const ADMIN_EMAILS = ["rp@gmail.com"];
export const LAWYER_EMAILS: string[] = [];

export type UserRole = "admin" | "lawyer" | "user";

export function isAdminEmail(email: string | undefined) {
  return !!email && ADMIN_EMAILS.includes(email.toLowerCase());
}

export function isLawyerEmail(email: string | undefined) {
  return !!email && LAWYER_EMAILS.includes(email.toLowerCase());
}

export function getUserRole(email: string | undefined): UserRole {
  if (isAdminEmail(email)) return "admin";
  if (isLawyerEmail(email)) return "lawyer";
  return "user";
}
