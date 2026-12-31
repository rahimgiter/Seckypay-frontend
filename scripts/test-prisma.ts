import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
  const c = {
    admins: await prisma.admin.count(),
    users: await prisma.user.count(),
    brands: await prisma.merchantBrand.count(),
    dossiers: await prisma.complianceDossier.count(),
    auditLogs: await prisma.auditLog.count(),
    transactions: await prisma.transaction.count(),
    apiKeys: await prisma.apiKey.count(),
    webhooks: await prisma.webhook.count(),
    connectors: await prisma.connector.count(),
    plans: await prisma.plan.count(),
  };
  console.log("Counts:", JSON.stringify(c, null, 2));
  await prisma.$disconnect();
}
main().catch(e => { console.error(e); process.exit(1); });