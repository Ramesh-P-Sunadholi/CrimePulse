export const ADMIN_EMAILS = ["rp@gmail.com"];

export function isAdminEmail(email: string | undefined) {
  return !!email && ADMIN_EMAILS.includes(email.toLowerCase());
}
