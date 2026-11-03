import { defineAction } from "@agent-native/core/action";
import { getRequestUserEmail } from "@agent-native/core/server";
import { sql } from "drizzle-orm";

import { getUserRole } from "../server/admin.js";
import { getDb } from "../server/db.js";

type UserRow = {
  name: string;
  email: string;
  created_at: string | Date;
  last_seen: string | Date | null;
  case_count: number | string;
};

export default defineAction({
  description:
    "List registered users with their sign-up date, last session activity, and saved case count. Admins and lawyers only.",
  http: { method: "GET" },
  run: async () => {
    const email = getRequestUserEmail();
    if (!email) throw new Error("Sign in to view users.");
    if ((await getUserRole(email)) === "user") throw new Error("Only admins and lawyers can view users.");

    const query = sql`
      SELECT
        u.name,
        u.email,
        u.created_at,
        (SELECT MAX(s.updated_at) FROM "session" s WHERE s.user_id = u.id) AS last_seen,
        (SELECT COUNT(*) FROM incident_cases c WHERE c.owner_email = u.email) AS case_count
      FROM "user" u
      ORDER BY u.created_at DESC
    `;
    const result = (await getDb().execute(query)) as unknown as UserRow[] | { rows: UserRow[] };
    const rows = Array.isArray(result) ? result : result.rows;

    return rows.map((row) => ({
      name: row.name,
      email: row.email,
      createdAt: new Date(row.created_at).toISOString(),
      lastSeen: row.last_seen ? new Date(row.last_seen).toISOString() : null,
      caseCount: Number(row.case_count),
    }));
  },
});
