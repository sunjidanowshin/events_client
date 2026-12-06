import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is missing. Please add it to .env.local.");
}

// Reuse the connection when Next.js reloads in development.
const globalForMongo = globalThis;
const client = globalForMongo._communityCareMongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
  globalForMongo._communityCareMongoClient = client;
}

export const db = client.db(process.env.MONGODB_DB || "communitycare");
