import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export async function isAuthenticated() {
  const secret = process.env.AUTH_SECRET || "";
  if (!secret) return false;
  const actual = (await cookies()).get("mk_invoice_session")?.value || "";
  const expected = createHmac("sha256", secret).update("mk-realtors-session").digest("hex");
  const a = Buffer.from(actual), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
