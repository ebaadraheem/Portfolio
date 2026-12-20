import { marked } from "marked";

// Blog content can be Markdown, HTML, or a mix of both (Markdown allows raw
// HTML). This file has no server-only imports so the admin preview can use it.

marked.setOptions({ gfm: true, breaks: false });

// If a whole HTML document was pasted (<html><body>...), keep only the body.
function unwrapHtmlDocument(content) {
  const body = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (body) return body[1];
  return content.replace(/<!doctype[^>]*>/i, "").replace(/<\/?html[^>]*>/gi, "").replace(/<head[\s\S]*?<\/head>/i, "");
}

function stripTags(s) {
  return s.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
}

// First "# Heading" or <h1> in the content, if any.
export function firstHeading(content = "") {
  const md = content.match(/^\s*#\s+(.+?)\s*#*\s*$/m);
  const html = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const mdIndex = md ? content.indexOf(md[0]) : Infinity;
  const htmlIndex = html ? content.indexOf(html[0]) : Infinity;
  if (mdIndex === Infinity && htmlIndex === Infinity) return "";
  return mdIndex < htmlIndex ? md[1].trim() : stripTags(html[1]);
}

// Removes a leading heading that repeats the post title, so the title is not
// shown twice on the page.
function dropDuplicateTitle(content, title) {
  if (!title) return content;
  const norm = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
  const md = content.match(/^\s*#\s+(.+?)\s*#*\s*$/m);
  if (md && content.trimStart().startsWith(md[0].trim()) && norm(md[1]) === norm(title)) {
    return content.replace(md[0], "");
  }
  const html = content.match(/^\s*<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (html && norm(stripTags(html[1])) === norm(title)) {
    return content.replace(html[0], "");
  }
  return content;
}

export function renderContent(content = "", title = "") {
  const body = dropDuplicateTitle(unwrapHtmlDocument(content), title);
  return marked.parse(body);
}

export function plainText(content = "") {
  return unwrapHtmlDocument(content)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*#{1,6}\s+.*$/gm, " ")
    .replace(/[*_`>#~|-]+/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
}

// Summary for post cards: the first paragraphs of prose, skipping headings,
// lists, tables and code (works the same for Markdown and HTML).
export function makeExcerpt(content = "", max = 220) {
  const html = marked.parse(unwrapHtmlDocument(content));
  let text = "";
  for (const m of html.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi)) {
    const t = plainText(m[1]);
    if (!t) continue;
    text += (text ? " " : "") + t;
    if (text.length >= max) break;
  }
  if (!text) text = plainText(content);
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

export function readingMinutes(content = "") {
  const words = plainText(content).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function slugify(s = "") {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
