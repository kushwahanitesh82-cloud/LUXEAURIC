import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const schemaPath = path.join(process.cwd(), "prisma", "schema.prisma");
const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";

const isPostgres =
  databaseUrl.startsWith("postgres://") ||
  databaseUrl.startsWith("postgresql://");

if (isPostgres) {
  console.log("[vercel-prepare] PostgreSQL DATABASE_URL detected. Configuring Prisma for PostgreSQL...");
  let schema = fs.readFileSync(schemaPath, "utf8");
  schema = schema.replace(/provider\s*=\s*"sqlite"/, 'provider = "postgresql"');
  // Ensure DATABASE_URL env exists if provider set POSTGRES_URL
  if (!process.env.DATABASE_URL && process.env.POSTGRES_URL) {
    process.env.DATABASE_URL = process.env.POSTGRES_URL;
  }
  fs.writeFileSync(schemaPath, schema, "utf8");

  execSync("npx prisma generate", { stdio: "inherit" });
  console.log("[vercel-prepare] Pushing schema to PostgreSQL...");
  execSync("npx prisma db push --skip-generate --accept-data-loss", {
    stdio: "inherit",
  });
  console.log("[vercel-prepare] Seeding PostgreSQL database (idempotent)...");
  execSync("npx tsx prisma/seed.ts", { stdio: "inherit" });
} else {
  console.log("[vercel-prepare] Using local SQLite Prisma schema.");
  execSync("npx prisma generate", { stdio: "inherit" });
}
