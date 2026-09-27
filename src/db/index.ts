import { Pool } from "@neondatabase/serverless";
import { drizzle, type NeonDatabase } from "drizzle-orm/neon-serverless";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;
const placeholderConnectionString =
  "postgresql://placeholder:placeholder@localhost:5432/placeholder";

export const isDatabaseConfigured = Boolean(connectionString);

if (!isDatabaseConfigured && typeof window === "undefined" && process.env.NODE_ENV !== "production") {
  console.warn(
    "[db] DATABASE_URL is not set. Database queries will not connect until a valid connection string is provided."
  );
}

export const pool: Pool = new Pool({
  connectionString: connectionString || placeholderConnectionString,
});

export const db: NeonDatabase<typeof schema> = drizzle(pool, { schema });

export { schema };
