import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, verifySessionToken } from "./auth";
import { ValidationError } from "./content";
import { isDbConfigured } from "./db";

// Wraps an admin API handler: checks the session again (the middleware already
// does, this is a second lock), the database setting, and turns errors into JSON.
export function adminHandler(fn) {
  return async (request, ctx) => {
    const ok = await verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
    if (!ok) return NextResponse.json({ error: "Not signed in." }, { status: 401 });
    if (!isDbConfigured()) {
      return NextResponse.json(
        { error: "The database is not connected yet: set MONGODB_URI in your environment variables." },
        { status: 503 }
      );
    }
    try {
      return await fn(request, ctx);
    } catch (err) {
      if (err instanceof ValidationError) {
        return NextResponse.json({ error: err.message }, { status: 400 });
      }
      console.error("[admin api]", err);
      return NextResponse.json({ error: "Something went wrong on the server." }, { status: 500 });
    }
  };
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    throw new ValidationError("The request body is not valid JSON.");
  }
}

// Refreshes the cached public pages after a change.
export function refreshPublicPages(...slugs) {
  revalidatePath("/");
  revalidatePath("/blog");
  for (const slug of slugs) if (slug) revalidatePath(`/blog/${slug}`);
}
