import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function resolveDatabaseUrl(): string | undefined {
  const configured =
    process.env.DATABASE_URL_POOLED ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL;
  if (configured && configured.trim().length > 0) {
    return configured.trim();
  }

  // Fallback for serverless environments (e.g. Vercel) before Postgres is attached:
  // copy bundled prisma/seed.db into writable OS tmp directory (/tmp/luxeauric.db).
  const seedDbPath = path.join(process.cwd(), "prisma", "seed.db");
  if (fs.existsSync(seedDbPath)) {
    const tmpDbPath = path.join(os.tmpdir(), "luxeauric.db");
    try {
      if (!fs.existsSync(tmpDbPath)) {
        fs.copyFileSync(seedDbPath, tmpDbPath);
      }
      const fallbackUrl = `file:${tmpDbPath}`;
      process.env.DATABASE_URL = fallbackUrl;
      return fallbackUrl;
    } catch {
      const readonlyUrl = `file:${seedDbPath}`;
      process.env.DATABASE_URL = readonlyUrl;
      return readonlyUrl;
    }
  }
  return undefined;
}

const resolvedUrl = resolveDatabaseUrl();

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    ...(resolvedUrl ? { datasources: { db: { url: resolvedUrl } } } : {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
