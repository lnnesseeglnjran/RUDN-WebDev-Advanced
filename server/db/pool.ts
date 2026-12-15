import pg from "pg";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  options: process.env.NODE_ENV === "test" ? "-c search_path=test" : undefined,
});