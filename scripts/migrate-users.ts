import { PrismaClient } from "@prisma/client";
import { readFileSync, existsSync } from "fs";
import { join } from "path";

const prisma = new PrismaClient();

async function main() {
  const dataDir = process.env.DATA_DIR || join(process.cwd(), "data");
  const usersFile = join(dataDir, "users.json");
  if (!existsSync(usersFile)) {
    console.log("Pas de users.json - rien à migrer");
    return;
  }
  const users = JSON.parse(readFileSync(usersFile, "utf8"));
  let migrated = 0;
  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email.toLowerCase() },
      update: {
        passwordHash: u.passwordHash,
        fullName: u.fullName,
        phone: u.phone || "",
        profileType: u.profileType || "entreprise",
        status: u.status || "active",
        profileData: u.profileData || {},
      },
      create: {
        email: u.email.toLowerCase(),
        passwordHash: u.passwordHash,
        fullName: u.fullName,
        phone: u.phone || "",
        profileType: u.profileType || "entreprise",
        status: u.status || "active",
        profileData: u.profileData || {},
      },
    });
    migrated++;
  }
  console.log("Users migrés:", migrated);
  await prisma.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });