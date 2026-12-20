import { NextResponse } from "next/server";
import { adminHandler, readJson, refreshPublicPages } from "../../../../lib/adminApi";
import { deleteNews, updateNews } from "../../../../lib/content";

export const dynamic = "force-dynamic";

export const PUT = adminHandler(async (request, { params }) => {
  const item = await updateNews(params.id, await readJson(request));
  if (!item) return NextResponse.json({ error: "News item not found." }, { status: 404 });
  refreshPublicPages();
  return NextResponse.json({ item });
});

export const DELETE = adminHandler(async (_req, { params }) => {
  const ok = await deleteNews(params.id);
  if (!ok) return NextResponse.json({ error: "News item not found." }, { status: 404 });
  refreshPublicPages();
  return NextResponse.json({ ok: true });
});
