import { PrismaClient } from "@prisma/client";
import { readFileSync, existsSync } from "fs";
import { join } from "path";

const prisma = new PrismaClient();

async function main() {
  const dataDir = process.env.DATA_DIR || join(process.cwd(), "data");
  const file = join(dataDir, "audit-log.json");
  if (!existsSync(file)) { console.log("No audit-log.json - nothing to migrate"); return; }

  const logs = JSON.parse(readFileSync(file, "utf8"));
  console.log(`Source: ${logs.length} logs from audit-log.json`);

  let created = 0, skipped = 0, errors = 0;

  for (const l of logs) {
    try {
      const existing = await prisma.auditLog.findUnique({ where: { id: l.id } });
      if (existing) { skipped++; continue; }
      await prisma.auditLog.create({
        data: {
          id: l.id,
          actor: l.actor || "system",
          actorRole: l.actorRole || "unknown",
          action: l.action,
          targetId: l.targetId,
          targetType: l.targetType,
          details: l.details,
          ip: l.ip || "0.0.0.0",
          timestamp: new Date(l.timestamp),
        },
      });
      created++;
    } catch (e: any) {
      errors++;
      console.error(`  ERROR ${l.id}: ${e.message}`);
    }
  }

  console.log(`Done: created ${created}, skipped ${skipped}, errors ${errors}`);
  const total = await prisma.auditLog.count();
  console.log(`Total in DB: ${total}`);

  await prisma.$disconnect();
  if (errors > 0) process.exit(1);
}

main().catch(e => { console.error(e); process.exit(1); });