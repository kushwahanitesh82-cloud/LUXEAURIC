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
  console.log("[vercel-prepare] No Postgres URL detected. Preparing SQLite Prisma schema & snapshot...");
  execSync("npx prisma generate", { stdio: "inherit" });

  // Build a fresh seeded SQLite snapshot at prisma/seed.db so Vercel deployments work out of the box
  // even before external PostgreSQL storage is attached.
  const seedDbUrl = "file:./seed.db";
  const envWithSeedDb = { ...process.env, DATABASE_URL: seedDbUrl };
  execSync("npx prisma db push --skip-generate --accept-data-loss", {
    stdio: "inherit",
    env: envWithSeedDb,
  });
  execSync("npx tsx prisma/seed.ts", {
    stdio: "inherit",
    env: envWithSeedDb,
  });
}
