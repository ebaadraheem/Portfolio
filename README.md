# ebaadraheem.online

Personal site of Ebaad Raheem, built with Next.js 14 (App Router) and Tailwind CSS.

## Blog and admin panel

- **Public blog:** `/blog` lists published posts; each post lives at `/blog/<slug>` and shows when it was published and when it was last updated. The three newest posts also appear in a Blog section on the home page.
- **Admin panel:** `/admin` (sign in with the email and password from your environment variables).
  - **Blog posts:** "+ Add new", paste the post (Markdown or HTML), then **Publish** or **Save draft**. Open any post to edit it, unpublish it or delete it. The title is optional if the content starts with a heading.
  - **News:** add, edit, delete and reorder the News items on the home page.
- Changes go live immediately; no commit or redeploy is needed.

Content is stored in MongoDB (`posts`, `news` and `settings` collections). Until `MONGODB_URI` is set, the site still builds and shows the original News items, and the blog is empty.

## Setup

1. Create a free MongoDB Atlas cluster, a database user, and allow access from anywhere (`0.0.0.0/0`), since Vercel's IP addresses change.
2. Set the variables from `.env.example` in Vercel (Project → Settings → Environment Variables) and redeploy.
3. Open `/admin`, sign in, and open the News tab once: this copies the current News items into the database.

To change your password, change `ADMIN_PASSWORD` and redeploy; this also signs out every open session.

## Development

```bash
cp .env.example .env.local   # fill in the values
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and [http://localhost:3000/admin](http://localhost:3000/admin).

## Where things live

| What | File |
|---|---|
| Home page sections | `app/components/*` (`HomeContent.jsx` puts them together) |
| Name, email, links, "last updated" | `app/lib/site.js` |
| Blog pages | `app/blog/` |
| Admin pages | `app/admin/` |
| Admin API | `app/api/admin/` |
| Sign-in and session cookie | `app/lib/auth.js`, `middleware.js` |
| Database reads and writes | `app/lib/content.js` |
| Markdown/HTML rendering | `app/lib/markdown.js` |
