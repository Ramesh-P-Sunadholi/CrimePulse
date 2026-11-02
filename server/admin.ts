import { eq } from "drizzle-orm";

import { getDb, schema } from "./db.js";

export const ADMIN_EMAILS = ["rp@gmail.com"];

export type UserRole = "admin" | "lawyer" | "user";

export function isAdminEmail(email: string | undefined) {
  return !!email && ADMIN_EMAILS.includes(email.toLowerCase());
}

export async function getUserRole(email: string | undefined): Promise<UserRole> {
  if (isAdminEmail(email)) return "admin";
  if (!email) return "user";
  const [lawyer] = await getDb()
    .select({ email: schema.lawyers.email })
    .from(schema.lawyers)
    .where(eq(schema.lawyers.email, email.toLowerCase()))
    .limit(1);
  return lawyer ? "lawyer" : "user";
}
