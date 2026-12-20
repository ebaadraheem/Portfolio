import { NextResponse } from "next/server";
import {
  SESSION_COOKIE,
  authConfigured,
  checkCredentials,
  createSessionToken,
  sessionCookieOptions,
} from "../../../lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!authConfigured()) {
    return NextResponse.json(
      { error: "Admin sign-in is not set up: set ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET (32+ characters)." },
      { status: 503 }
    );
  }
  let body = {};
  try {
    body = await request.json();
  } catch {}

  const ok = await checkCredentials(body.email, body.password);
  if (!ok) {
    // Slows down password guessing.
    await new Promise((r) => setTimeout(r, 1000));
    return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSessionToken(), sessionCookieOptions);
  return res;
}
