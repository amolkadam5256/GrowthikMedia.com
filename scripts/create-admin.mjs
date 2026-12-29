// Creates an admin login, or resets the password of an existing one.
// Usage: npm run admin:create
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

let hidden = false;
const output = new Writable({
  write(chunk, encoding, done) {
    if (!hidden) process.stdout.write(chunk, encoding);
    done();
  },
});
const prompt = createInterface({ input: process.stdin, output, terminal: process.stdin.isTTY });
const db = new PrismaClient({ log: [] });

try {
  const email = (await prompt.question("Admin email: ")).trim().toLowerCase();
  process.stdout.write("Password (12 or more characters, hidden while you type): ");
  hidden = true;
  const password = await prompt.question("");
  hidden = false;
  console.log();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That email is not valid.");
  if (password.length < 12) throw new Error("The password needs 12 or more characters.");

  const hash = await bcrypt.hash(password, 10);
  await db.admin.upsert({
    where: { email },
    update: { password: hash, isActive: true },
    create: { email, password: hash, name: "Admin", role: "SUPER_ADMIN" },
  });
  console.log(`Admin login is ready for ${email}.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  prompt.close();
  await db.$disconnect();
}
