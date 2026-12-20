import { ObjectId } from "mongodb";
import { getDb, isDbConfigured } from "./db";
import { DEFAULT_NEWS } from "./defaultNews";
import { firstHeading, makeExcerpt, readingMinutes, slugify } from "./markdown";

// ---------- helpers ----------

const iso = (d) => (d ? new Date(d).toISOString() : null);

function toId(id) {
  if (!ObjectId.isValid(id)) return null;
  return new ObjectId(id);
}

function serializePost(doc, { withContent = true } = {}) {
  if (!doc) return null;
  const post = {
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt || "",
    published: Boolean(doc.published),
    readingMinutes: doc.readingMinutes || 1,
    createdAt: iso(doc.createdAt),
    updatedAt: iso(doc.updatedAt),
    publishedAt: iso(doc.publishedAt),
  };
  if (withContent) post.content = doc.content || "";
  return post;
}

function serializeNews(doc) {
  return {
    id: doc._id.toString(),
    date: doc.date,
    text: doc.text,
    order: doc.order,
    updatedAt: iso(doc.updatedAt),
  };
}

export class ValidationError extends Error {}

async function postsCol() {
  const db = await getDb();
  const col = db.collection("posts");
  if (!globalThis._portfolioPostIndexes) {
    globalThis._portfolioPostIndexes = col
      .createIndex({ slug: 1 }, { unique: true })
      .catch(() => (globalThis._portfolioPostIndexes = undefined));
  }
  await globalThis._portfolioPostIndexes;
  return col;
}

async function newsCol() {
  const db = await getDb();
  return db.collection("news");
}

async function uniqueSlug(col, base, excludeId) {
  const root = base || "post";
  let slug = root;
  for (let i = 2; ; i++) {
    const clash = await col.findOne({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) });
    if (!clash) return slug;
    slug = `${root}-${i}`;
  }
}

// Validates admin input and works out the derived fields.
function preparePost(input) {
  const content = String(input.content || "");
  if (!content.trim()) throw new ValidationError("The post content is empty.");
  const title = String(input.title || "").trim() || firstHeading(content);
  if (!title) {
    throw new ValidationError("Add a title, or start the content with a heading (# My title).");
  }
  return {
    title,
    content,
    excerpt: makeExcerpt(content),
    readingMinutes: readingMinutes(content),
    published: Boolean(input.published),
  };
}

// ---------- public reads ----------

export async function listPublishedPosts(limit = 0) {
  if (!isDbConfigured()) return [];
  const col = await postsCol();
  const cursor = col
    .find({ published: true }, { projection: { content: 0 } })
    .sort({ publishedAt: -1 });
  if (limit) cursor.limit(limit);
  return (await cursor.toArray()).map((d) => serializePost(d, { withContent: false }));
}

export async function getPublishedPost(slug) {
  if (!isDbConfigured()) return null;
  const col = await postsCol();
  return serializePost(await col.findOne({ slug, published: true }));
}

export async function getPublicNews() {
  if (!isDbConfigured()) return DEFAULT_NEWS;
  const items = await (await newsCol()).find().sort({ order: 1 }).toArray();
  if (items.length === 0) {
    // Until News is first opened in /admin, keep showing the original items.
    return (await newsSeeded()) ? [] : DEFAULT_NEWS;
  }
  return items.map(serializeNews);
}

// ---------- admin: posts ----------

export async function listAllPosts() {
  const col = await postsCol();
  const docs = await col.find({}, { projection: { content: 0 } }).sort({ updatedAt: -1 }).toArray();
  return docs.map((d) => serializePost(d, { withContent: false }));
}

export async function getPostById(id) {
  const _id = toId(id);
  if (!_id) return null;
  return serializePost(await (await postsCol()).findOne({ _id }));
}

export async function createPost(input) {
  const col = await postsCol();
  const data = preparePost(input);
  const now = new Date();
  const slug = await uniqueSlug(col, slugify(input.slug || data.title));
  const doc = {
    ...data,
    slug,
    createdAt: now,
    updatedAt: now,
    publishedAt: data.published ? now : null,
  };
  const res = await col.insertOne(doc);
  return serializePost({ ...doc, _id: res.insertedId });
}

// Returns { post, previousSlug } so callers can refresh the old URL too.
export async function updatePost(id, input) {
  const _id = toId(id);
  if (!_id) return null;
  const col = await postsCol();
  const existing = await col.findOne({ _id });
  if (!existing) return null;
  const data = preparePost(input);
  const wanted = slugify(input.slug || "") || existing.slug;
  const slug = wanted === existing.slug ? existing.slug : await uniqueSlug(col, wanted, _id);
  const now = new Date();
  const update = {
    ...data,
    slug,
    updatedAt: now,
    publishedAt: data.published ? existing.publishedAt || now : existing.publishedAt || null,
  };
  await col.updateOne({ _id }, { $set: update });
  return { post: serializePost({ ...existing, ...update }), previousSlug: existing.slug };
}

export async function deletePost(id) {
  const _id = toId(id);
  if (!_id) return null;
  const col = await postsCol();
  const existing = await col.findOne({ _id }, { projection: { slug: 1 } });
  if (!existing) return null;
  await col.deleteOne({ _id });
  return existing.slug;
}

// ---------- admin: news ----------

async function newsSeeded() {
  const db = await getDb();
  return Boolean(await db.collection("settings").findOne({ _id: "newsSeeded" }));
}

export async function listNewsAdmin() {
  const col = await newsCol();
  if (!(await newsSeeded())) {
    // First visit: copy the original News items into the database once.
    const db = await getDb();
    const res = await db
      .collection("settings")
      .updateOne({ _id: "newsSeeded" }, { $setOnInsert: { at: new Date() } }, { upsert: true });
    if (res.upsertedCount === 1 && (await col.countDocuments()) === 0) {
      const now = new Date();
      await col.insertMany(
        DEFAULT_NEWS.map((n, i) => ({ ...n, order: i, createdAt: now, updatedAt: now }))
      );
    }
  }
  return (await col.find().sort({ order: 1 }).toArray()).map(serializeNews);
}

function prepareNews(input) {
  const date = String(input.date || "").trim();
  const text = String(input.text || "").trim();
  if (!date || !text) throw new ValidationError("Both the date label and the text are needed.");
  return { date, text };
}

export async function createNews(input) {
  const col = await newsCol();
  const data = prepareNews(input);
  const first = await col.find().sort({ order: 1 }).limit(1).toArray();
  const order = first.length ? first[0].order - 1 : 0;
  const now = new Date();
  const doc = { ...data, order, createdAt: now, updatedAt: now };
  const res = await col.insertOne(doc);
  return serializeNews({ ...doc, _id: res.insertedId });
}

export async function updateNews(id, input) {
  const _id = toId(id);
  if (!_id) return null;
  const col = await newsCol();
  const data = prepareNews(input);
  const res = await col.findOneAndUpdate(
    { _id },
    { $set: { ...data, updatedAt: new Date() } },
    { returnDocument: "after" }
  );
  return res ? serializeNews(res) : null;
}

export async function deleteNews(id) {
  const _id = toId(id);
  if (!_id) return false;
  const res = await (await newsCol()).deleteOne({ _id });
  return res.deletedCount === 1;
}

export async function reorderNews(ids) {
  if (!Array.isArray(ids)) throw new ValidationError("Expected a list of ids.");
  const col = await newsCol();
  const ops = ids
    .map((id, i) => ({ _id: toId(id), i }))
    .filter((x) => x._id)
    .map(({ _id, i }) => ({ updateOne: { filter: { _id }, update: { $set: { order: i } } } }));
  if (ops.length) await col.bulkWrite(ops);
}
