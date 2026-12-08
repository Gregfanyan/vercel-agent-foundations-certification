import { createHmac } from "node:crypto";

/**
 * Shared admin-gate helpers, imported by `proxy.ts` (cookie check) and
 * `lib/admin-actions.ts` (login/logout server actions).
 *
 * The password comes from the `ADMIN_PASSWORD` env var (never commit it).
 * The cookie holds an HMAC derived from it, not the password itself.
 * If the env var is unset the gate is locked: no token exists, nothing matches.
 */
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
export const ADMIN_COOKIE_NAME = "admin_auth";

// ponytail: stateless token, no per-session revocation; changing ADMIN_PASSWORD
// invalidates every session. Add a server-side session store if that's not enough.
export function adminSessionToken(): string | null {
  if (!ADMIN_PASSWORD) return null;
  return createHmac("sha256", ADMIN_PASSWORD).update("admin-session").digest("hex");
}
