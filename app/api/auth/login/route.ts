import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const session = () => createHmac("sha256", process.env.AUTH_SECRET || "").update("mk-realtors-session").digest("hex");

export async function POST(request: NextRequest) {
  if (!process.env.INVOICE_PASSWORD || !process.env.AUTH_SECRET) return NextResponse.json({ error: "The server is not configured." }, { status: 500 });
  const { password } = await request.json();
  const expected = Buffer.from(process.env.INVOICE_PASSWORD);
  const received = Buffer.from(String(password || ""));
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set("mk_invoice_session", session(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 28800 });
  return response;
}
