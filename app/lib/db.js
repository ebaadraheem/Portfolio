import { MongoClient } from "mongodb";

// One shared connection per server instance (important on Vercel, where each
// request must not open a new connection).
export function isDbConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

export async function getDb() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not set");
  }
  if (!globalThis._portfolioMongo) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    });
    globalThis._portfolioMongo = client.connect().catch((err) => {
      // Do not cache a failed connection; try again on the next request.
      globalThis._portfolioMongo = undefined;
      throw err;
    });
  }
  const client = await globalThis._portfolioMongo;
  return client.db(process.env.MONGODB_DB || "portfolio");
}
