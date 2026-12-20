import { NextResponse } from "next/server";
import { adminHandler, readJson, refreshPublicPages } from "../../../../lib/adminApi";
import { deletePost, getPostById, updatePost } from "../../../../lib/content";

export const dynamic = "force-dynamic";

const notFound = () => NextResponse.json({ error: "Post not found." }, { status: 404 });

export const GET = adminHandler(async (_req, { params }) => {
  const post = await getPostById(params.id);
  return post ? NextResponse.json({ post }) : notFound();
});

export const PUT = adminHandler(async (request, { params }) => {
  const result = await updatePost(params.id, await readJson(request));
  if (!result) return notFound();
  refreshPublicPages(result.post.slug, result.previousSlug);
  return NextResponse.json({ post: result.post });
});

export const DELETE = adminHandler(async (_req, { params }) => {
  const slug = await deletePost(params.id);
  if (!slug) return notFound();
  refreshPublicPages(slug);
  return NextResponse.json({ ok: true });
});
