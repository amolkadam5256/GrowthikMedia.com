// Read-only database check. Usage: npm run db:check
// Prints whether the login works and how many rows each table holds.
import { PrismaClient, Prisma } from "@prisma/client";

const db = new PrismaClient({ log: [] });
const url = new URL(process.env.DATABASE_URL ?? "postgresql://missing");
console.log(`Database: ${url.hostname}${url.pathname}`);

try {
  await db.$queryRaw`SELECT 1`;
  console.log("Connection: OK\n");

  let failed = false;
  for (const { name, dbName } of Prisma.dmmf.datamodel.models) {
    try {
      const rows = await db[name[0].toLowerCase() + name.slice(1)].count();
      console.log(`  ${(dbName ?? name).padEnd(22)} ${rows} rows`);
    } catch (error) {
      failed = true;
      console.log(`  ${(dbName ?? name).padEnd(22)} MISSING OR BROKEN (${error.code ?? "error"})`);
    }
  }
  if (failed) process.exitCode = 1;
} catch (error) {
  console.log("Connection: FAILED");
  console.log(String(error.message).trim().split("\n").pop());
  console.log("\nCheck DATABASE_URL in .env.local against Supabase > Connect > Transaction pooler,");
  console.log("including the password, and that the Supabase project is not paused.");
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
