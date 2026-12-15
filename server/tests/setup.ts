import { readFileSync } from "node:fs";

process.env.NODE_ENV = "test";

const envTest = readFileSync(".env.test", "utf8");
for (const line of envTest.split("\n")) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;
  const eq = trimmed.indexOf("=");
  if (eq === -1) continue;
  const key = trimmed.slice(0, eq).trim();
  const value = trimmed.slice(eq + 1).trim();
  process.env[key] = value;
}

const url = process.env.DATABASE_URL ?? "";
if (!url.includes("/db06") || process.env.NODE_ENV !== "test") {
  throw new Error("ОСТАНОВКА: тесты должны идти только с базой db06 и NODE_ENV=test");
}