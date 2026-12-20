import HomeContent from "./components/HomeContent";
import { getPublicNews, listPublishedPosts } from "./lib/content";
import { DEFAULT_NEWS } from "./lib/defaultNews";

// The page is cached and refreshed right away whenever you save something in
// /admin; this hourly refresh is only a safety net.
export const revalidate = 3600;

export default async function Home() {
  let news = DEFAULT_NEWS;
  let latestPosts = [];
  try {
    [news, latestPosts] = await Promise.all([getPublicNews(), listPublishedPosts(3)]);
  } catch (err) {
    // If the database is unreachable, still show the site with the built-in News.
    console.error("[home] could not load content:", err);
  }
  return <HomeContent news={news} latestPosts={latestPosts} />;
}
