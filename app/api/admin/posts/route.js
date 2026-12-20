import { NextResponse } from "next/server";
import { adminHandler, readJson, refreshPublicPages } from "../../../lib/adminApi";
import { createPost, listAllPosts } from "../../../lib/content";

export const dynamic = "force-dynamic";

export const GET = adminHandler(async () => {
  return NextResponse.json({ posts: await listAllPosts() });
});

export const POST = adminHandler(async (request) => {
  const post = await createPost(await readJson(request));
  refreshPublicPages(post.slug);
  return NextResponse.json({ post }, { status: 201 });
});
