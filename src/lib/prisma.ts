import { PrismaClient } from "../generated/prisma/client";
import path from "path";
import { existsSync } from "fs";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Ensure DATABASE_URL is set, default to dev.db in project root
// Use absolute path to avoid issues with working directory
if (!process.env.DATABASE_URL) {
  const projectRoot = process.cwd();
  const dbPath = path.resolve(projectRoot, "dev.db");
  // SQLite needs the file: protocol with absolute path
  process.env.DATABASE_URL = `file:${dbPath}`;
  
  // Verify the file exists
  if (!existsSync(dbPath)) {
    console.warn(`Warning: Database file not found at ${dbPath}`);
  }
}

// Log the database URL in development for debugging
if (process.env.NODE_ENV === "development") {
  console.log("Database URL:", process.env.DATABASE_URL);
  console.log("Database file exists:", existsSync(process.env.DATABASE_URL.replace("file:", "")));
}

// Create Prisma client with explicit database URL
const databaseUrl = process.env.DATABASE_URL;

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url: databaseUrl,
      },
    },
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

