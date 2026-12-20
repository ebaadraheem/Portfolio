import { NextResponse } from "next/server";
import { adminHandler, readJson, refreshPublicPages } from "../../../lib/adminApi";
import { createNews, listNewsAdmin } from "../../../lib/content";

export const dynamic = "force-dynamic";

export const GET = adminHandler(async () => {
  return NextResponse.json({ news: await listNewsAdmin() });
});

export const POST = adminHandler(async (request) => {
  const item = await createNews(await readJson(request));
  refreshPublicPages();
  return NextResponse.json({ item }, { status: 201 });
});
