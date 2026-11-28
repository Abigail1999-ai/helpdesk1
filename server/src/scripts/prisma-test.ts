// Saves a synthetic ticket, reads it back, prints it, then deletes it.
import "dotenv/config";
import { prisma } from "../db.js";

async function main() {
  console.log("1. Saving sample ticket...");
  const created = await prisma.ticket.create({
    data: {
      subject: "[TEST] Cannot open course materials",
      customerEmail: "test.student@example.com",
      body: "Hi, the link to week 3 materials returns an error.",
    },
  });
  console.log("   Saved ticket id:", created.id);

  console.log("2. Reading it back...");
  const found = await prisma.ticket.findUnique({ where: { id: created.id } });
  console.log("  ", found);

  const ok = found?.subject === created.subject && found?.status === "OPEN";
  console.log(ok ? "RESULT: PASS" : "RESULT: FAIL");

  await prisma.ticket.delete({ where: { id: created.id } });
  console.log("3. Sample ticket deleted.");
}

main()
  .catch((e) => {
    console.error("RESULT: FAIL", e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
