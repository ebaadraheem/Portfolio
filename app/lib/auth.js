// Admin sign-in: one account, set by environment variables.
//   ADMIN_EMAIL     the email you sign in with
//   ADMIN_PASSWORD  the password you sign in with
//   SESSION_SECRET  a long random string (32+ characters) used to sign the cookie
//
// Uses Web Crypto only, so it works both in middleware (edge) and in API routes.
// Changing ADMIN_PASSWORD or SESSION_SECRET signs out every open session.

export const SESSION_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

const enc = new TextEncoder();

function b64url(bytes) {
  let s = "";
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(s) {
  return atob(s.replace(/-/g, "+").replace(/_/g, "/"));
}

export function authConfigured() {
  return Boolean(
    process.env.ADMIN_EMAIL &&
      process.env.ADMIN_PASSWORD &&
      process.env.SESSION_SECRET &&
      process.env.SESSION_SECRET.length >= 32
  );
}

async function sign(data) {
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(`${process.env.SESSION_SECRET}:${process.env.ADMIN_PASSWORD}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

async function sha256(s) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)));
}

function equalBytes(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function checkCredentials(email, password) {
  if (!authConfigured()) return false;
  const [e1, e2, p1, p2] = await Promise.all([
    sha256(String(email || "").trim().toLowerCase()),
    sha256(process.env.ADMIN_EMAIL.trim().toLowerCase()),
    sha256(String(password || "")),
    sha256(process.env.ADMIN_PASSWORD),
  ]);
  // Evaluate both so timing does not reveal which one was wrong.
  const okEmail = equalBytes(e1, e2);
  const okPassword = equalBytes(p1, p2);
  return okEmail && okPassword;
}

export async function createSessionToken() {
  const payload = b64url(
    enc.encode(
      JSON.stringify({
        sub: process.env.ADMIN_EMAIL.trim().toLowerCase(),
        exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE,
      })
    )
  );
  return `${payload}.${await sign(payload)}`;
}

export async function verifySessionToken(token) {
  if (!token || !authConfigured()) return false;
  const [payload, sig] = String(token).split(".");
  if (!payload || !sig) return false;
  const expected = await sign(payload);
  if (!equalBytes(enc.encode(sig), enc.encode(expected))) return false;
  try {
    const data = JSON.parse(fromB64url(payload));
    return (
      data.sub === process.env.ADMIN_EMAIL.trim().toLowerCase() &&
      typeof data.exp === "number" &&
      data.exp > Math.floor(Date.now() / 1000)
    );
  } catch {
    return false;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
  maxAge: SESSION_MAX_AGE,
};
