import { NextResponse } from "next/server";
import { adminHandler, readJson, refreshPublicPages } from "../../../../lib/adminApi";
import { reorderNews } from "../../../../lib/content";

export const dynamic = "force-dynamic";

export const POST = adminHandler(async (request) => {
  const { ids } = await readJson(request);
  await reorderNews(ids);
  refreshPublicPages();
  return NextResponse.json({ ok: true });
});
