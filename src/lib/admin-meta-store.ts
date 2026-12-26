import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";
import { listCompanies } from "./admin-store";

// ============================================================
// TRANSACTIONS CROSS-MERCHANTS
// ============================================================
export type GlobalTx = {
  id: string;
  reference: string;
  date: string;
  companyId: string;
  companyName: string;
  profileType: "startup" | "entreprise";
  subject: string;
  operator: string;
  amount: number;
  partnerFee: number;
  seckypayFee: number;
  net: number;
  status: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const GLOBAL_TX_FILE = join(DATA_DIR, "admin-global-transactions.json");

function ensureGlobalTx() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(GLOBAL_TX_FILE)) {
    const companies = listCompanies();
    const ops = ["Orange Money", "Moov Money", "Telecel Money", "Carte Visa"];
    const statuses = ["CONFIRMED", "CONFIRMED", "CONFIRMED", "PENDING", "FAILED"];
    const subjects = ["Cantine octobre", "Livraison", "Scolarite", "Abonnement", "Facture #234", "Achat boutique", "Commande #891"];
    const list: GlobalTx[] = [];
    const now = Date.now();
    for (let i = 0; i < 30; i++) {
      const company = companies[i % companies.length];
      if (!company) continue;
      const amount = 5000 + Math.floor(Math.random() * 50000);
      const partnerFee = Math.round(amount * 0.03);
      const seckypayFee = Math.round(amount * 0.01);
      list.push({
        id: "gtx_" + randomBytes(6).toString("hex"),
        reference: "cmd-2026-" + String(10000 + i).padStart(5, "0"),
        date: new Date(now - i * 3600000 - Math.random() * 3600000).toISOString(),
        companyId: company.id,
        companyName: company.name,
        profileType: company.profileType,
        subject: subjects[i % subjects.length],
        operator: ops[i % ops.length],
        amount,
        partnerFee,
        seckypayFee,
        net: amount - partnerFee - seckypayFee,
        status: statuses[i % statuses.length],
      });
    }
    writeFileSync(GLOBAL_TX_FILE, JSON.stringify(list, null, 2), "utf8");
  }
}

export function listGlobalTx(): GlobalTx[] {
  ensureGlobalTx();
  try { return JSON.parse(readFileSync(GLOBAL_TX_FILE, "utf8")); } catch { return []; }
}

// ============================================================
// NOTIFICATION TEMPLATES
// ============================================================
export type NotifTemplate = {
  id: string;
  code: string;
  name: string;
  subject: string;
  body: string;
  category: "auth" | "transaction" | "kyc" | "admin" | "marketing";
  variables: string[];
  active: boolean;
  updatedAt: string;
};

const NOTIF_FILE = join(DATA_DIR, "notification-templates.json");

function ensureNotif() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(NOTIF_FILE)) {
    const now = new Date().toISOString();
    const list: NotifTemplate[] = [
      { id: "ntf_" + randomBytes(4).toString("hex"), code: "AUTH_2FA", name: "Code 2FA admin", subject: "SeckyPay Admin - Code de verification", body: "Bonjour,\n\nVotre code de verification est : {{code}}\n\nIl expire dans 5 minutes.\n\nSi vous n'etes pas a l'origine de cette demande, contactez immediatement l'equipe securite.", category: "auth", variables: ["code"], active: true, updatedAt: now },
      { id: "ntf_" + randomBytes(4).toString("hex"), code: "AUTH_EMAIL_VERIFY", name: "Verification email signup", subject: "Confirmez votre adresse email SeckyPay", body: "Bonjour {{name}},\n\nMerci de vous etre inscrit sur SeckyPay.\n\nCliquez sur le lien ci-dessous pour confirmer votre email :\n{{link}}\n\nCe lien expire dans 10 minutes.", category: "auth", variables: ["name", "link"], active: true, updatedAt: now },
      { id: "ntf_" + randomBytes(4).toString("hex"), code: "AUTH_PASSWORD_RESET", name: "Reinitialisation mot de passe", subject: "Reinitialisation de votre mot de passe SeckyPay", body: "Bonjour {{name}},\n\nVous avez demande a reinitialiser votre mot de passe.\n\nCliquez sur le lien : {{link}}\n\nCe lien expire dans 10 minutes. Si vous n'etes pas a l'origine de cette demande, ignorez cet email.", category: "auth", variables: ["name", "link"], active: true, updatedAt: now },
      { id: "ntf_" + randomBytes(4).toString("hex"), code: "TXN_COLLECT_OK", name: "Transaction Collect confirmee", subject: "Paiement recu - {{reference}}", body: "Bonjour,\n\nUn paiement a ete recu.\n\nReference : {{reference}}\nMontant brut : {{amount}} XOF\nFrais partenaires : {{partnerFee}} XOF\nCommission SeckyPay : {{seckypayFee}} XOF\nMontant net : {{net}} XOF\n\nConsultez votre tableau de bord pour plus de details.", category: "transaction", variables: ["reference", "amount", "partnerFee", "seckypayFee", "net"], active: true, updatedAt: now },
      { id: "ntf_" + randomBytes(4).toString("hex"), code: "KYC_APPROVED", name: "KYC approuve", subject: "Votre compte SeckyPay est active !", body: "Bonjour {{name}},\n\nNous avons le plaisir de vous informer que votre dossier KYC/KYB a ete approuve.\n\nVous pouvez desormais acceder a votre espace marchand et commencer a encaisser.\n\nBienvenue chez SeckyPay !", category: "kyc", variables: ["name"], active: true, updatedAt: now },
      { id: "ntf_" + randomBytes(4).toString("hex"), code: "KYC_INFO_REQUIRED", name: "Complement KYC requis", subject: "Action requise sur votre dossier SeckyPay", body: "Bonjour {{name}},\n\nNotre equipe conformite a besoin de complements pour finaliser votre dossier.\n\nMotif : {{reason}}\n\nMerci de vous connecter a votre espace pour completer votre dossier.", category: "kyc", variables: ["name", "reason"], active: true, updatedAt: now },
      { id: "ntf_" + randomBytes(4).toString("hex"), code: "ADMIN_NEW_ONBOARDING", name: "Nouveau dossier KYC a examiner", subject: "[Admin] Nouveau dossier : {{companyName}}", body: "Un nouveau dossier attend votre revue.\n\nEntreprise : {{companyName}}\nType : {{profileType}}\nSoumis le : {{submittedAt}}\n\nAccedez a la file d'attente : {{adminUrl}}", category: "admin", variables: ["companyName", "profileType", "submittedAt", "adminUrl"], active: true, updatedAt: now },
      { id: "ntf_" + randomBytes(4).toString("hex"), code: "ADMIN_INCIDENT", name: "Incident connecteur", subject: "[Admin] Incident : {{connectorName}}", body: "Un incident a ete detecte.\n\nConnecteur : {{connectorName}}\nSeverite : {{severity}}\nDescription : {{description}}\n\nVoir les details : {{adminUrl}}", category: "admin", variables: ["connectorName", "severity", "description", "adminUrl"], active: true, updatedAt: now },
    ];
    writeFileSync(NOTIF_FILE, JSON.stringify(list, null, 2), "utf8");
  }
}

export function listNotif(): NotifTemplate[] {
  ensureNotif();
  try { return JSON.parse(readFileSync(NOTIF_FILE, "utf8")); } catch { return []; }
}
export function saveNotif(arr: NotifTemplate[]) {
  ensureNotif();
  writeFileSync(NOTIF_FILE, JSON.stringify(arr, null, 2), "utf8");
}
export function updateNotif(id: string, patch: Partial<NotifTemplate>): NotifTemplate | null {
  const arr = listNotif();
  const t = arr.find(x => x.id === id);
  if (!t) return null;
  Object.assign(t, patch, { updatedAt: new Date().toISOString() });
  saveNotif(arr);
  return t;
}

// ============================================================
// PLANS
// ============================================================
export type Plan = {
  id: string;
  code: string;
  name: string;
  description: string;
  commissionPct: number;
  fixedFee: number;
  monthlyFee: number;
  minVolume: number;
  maxVolume: number;
  features: string[];
  active: boolean;
  createdAt: string;
};

const PLAN_FILE = join(DATA_DIR, "plans.json");

function ensurePlans() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(PLAN_FILE)) {
    const now = new Date().toISOString();
    const list: Plan[] = [
      { id: "pln_" + randomBytes(4).toString("hex"), code: "STARTER", name: "Starter", description: "Pour les startups et developpeurs en phase de test", commissionPct: 1.5, fixedFee: 0, monthlyFee: 0, minVolume: 0, maxVolume: 5000000, features: ["0 abonnement", "Commission 1,5%", "1 cle Sandbox + 1 cle Live", "2 webhooks", "Support email"], active: true, createdAt: now },
      { id: "pln_" + randomBytes(4).toString("hex"), code: "BUSINESS", name: "Business", description: "Pour les marchands etablis avec volume regulier", commissionPct: 1.0, fixedFee: 0, monthlyFee: 0, minVolume: 5000000, maxVolume: 50000000, features: ["0 abonnement", "Commission 1,0%", "Cles illimitees", "Webhooks illimites", "Support prioritaire"], active: true, createdAt: now },
      { id: "pln_" + randomBytes(4).toString("hex"), code: "ENTERPRISE", name: "Enterprise", description: "Pour les grandes structures avec volume > 50M XOF/mois", commissionPct: 0.7, fixedFee: 0, monthlyFee: 0, minVolume: 50000000, maxVolume: -1, features: ["0 abonnement", "Commission 0,7%", "Tout Business", "Compte dedie", "SLA 99,9%", "Support 24/7"], active: true, createdAt: now },
    ];
    writeFileSync(PLAN_FILE, JSON.stringify(list, null, 2), "utf8");
  }
}

export function listPlans(): Plan[] {
  ensurePlans();
  try { return JSON.parse(readFileSync(PLAN_FILE, "utf8")); } catch { return []; }
}
export function savePlans(arr: Plan[]) {
  ensurePlans();
  writeFileSync(PLAN_FILE, JSON.stringify(arr, null, 2), "utf8");
}
export function updatePlan(id: string, patch: Partial<Plan>): Plan | null {
  const arr = listPlans();
  const p = arr.find(x => x.id === id);
  if (!p) return null;
  Object.assign(p, patch);
  savePlans(arr);
  return p;
}

// ============================================================
// BRANDS (MULTI-TENANTS)
// ============================================================
export type Brand = {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  logoUrl?: string;
  domain?: string;
  emailFooter: string;
  active: boolean;
  createdAt: string;
};

const BRAND_FILE = join(DATA_DIR, "brands.json");

function ensureBrands() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(BRAND_FILE)) {
    const now = new Date().toISOString();
    const list: Brand[] = [
      { id: "brd_" + randomBytes(4).toString("hex"), name: "SeckyPay", primaryColor: "#0049F5", secondaryColor: "#00C2FD", logoUrl: "/logo.png", domain: "seckypay.bf", emailFooter: "Secky Tech SARL - Ouagadougou, Burkina Faso", active: true, createdAt: now },
    ];
    writeFileSync(BRAND_FILE, JSON.stringify(list, null, 2), "utf8");
  }
}

export function listBrands(): Brand[] {
  ensureBrands();
  try { return JSON.parse(readFileSync(BRAND_FILE, "utf8")); } catch { return []; }
}
export function saveBrands(arr: Brand[]) {
  ensureBrands();
  writeFileSync(BRAND_FILE, JSON.stringify(arr, null, 2), "utf8");
}
export function updateBrand(id: string, patch: Partial<Brand>): Brand | null {
  const arr = listBrands();
  const b = arr.find(x => x.id === id);
  if (!b) return null;
  Object.assign(b, patch);
  saveBrands(arr);
  return b;
}
export function addBrand(input: { name: string; primaryColor: string; secondaryColor: string; domain?: string; emailFooter?: string }): Brand {
  const arr = listBrands();
  const b: Brand = {
    id: "brd_" + randomBytes(4).toString("hex"),
    name: input.name,
    primaryColor: input.primaryColor || "#0049F5",
    secondaryColor: input.secondaryColor || "#00C2FD",
    domain: input.domain,
    emailFooter: input.emailFooter || input.name,
    active: true,
    createdAt: new Date().toISOString(),
  };
  arr.push(b);
  saveBrands(arr);
  return b;
}

// ============================================================
// PLATFORM SETTINGS
// ============================================================
export type PlatformSettings = {
  supportEmail: string;
  noReplyEmail: string;
  alertEmail: string;
  defaultCurrency: string;
  defaultLocale: string;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  signupOpen: boolean;
  requireKybForProduction: boolean;
  minWithdrawalAmount: number;
  maxWebhooksPerMerchant: number;
  rateLimitPerKey: number;
};

const SETTINGS_FILE = join(DATA_DIR, "platform-settings.json");

function ensureSettings() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(SETTINGS_FILE)) {
    const s: PlatformSettings = {
      supportEmail: "support@seckypay.bf",
      noReplyEmail: "noreply@seckypay.bf",
      alertEmail: "alertes@seckypay.bf",
      defaultCurrency: "XOF",
      defaultLocale: "fr-FR",
      maintenanceMode: false,
      maintenanceMessage: "SeckyPay est en maintenance. Revenez dans quelques minutes.",
      signupOpen: true,
      requireKybForProduction: true,
      minWithdrawalAmount: 1000,
      maxWebhooksPerMerchant: 10,
      rateLimitPerKey: 100,
    };
    writeFileSync(SETTINGS_FILE, JSON.stringify(s, null, 2), "utf8");
  }
}

export function getSettings(): PlatformSettings {
  ensureSettings();
  try { return JSON.parse(readFileSync(SETTINGS_FILE, "utf8")); } catch { return {} as any; }
}
export function saveSettings(s: PlatformSettings) {
  ensureSettings();
  writeFileSync(SETTINGS_FILE, JSON.stringify(s, null, 2), "utf8");
}

// ============================================================
// INTEGRATIONS
// ============================================================
export type Integration = {
  id: string;
  code: string;
  name: string;
  category: "communication" | "monitoring" | "automation" | "payment" | "storage";
  description: string;
  enabled: boolean;
  config: Record<string, string>;
  connectedAt?: string;
  lastError?: string;
};

const INTEG_FILE = join(DATA_DIR, "integrations.json");

function ensureInteg() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(INTEG_FILE)) {
    const list: Integration[] = [
      { id: "int_" + randomBytes(4).toString("hex"), code: "RESEND", name: "Resend", category: "communication", description: "Envoi d'emails transactionnels", enabled: false, config: { apiKey: "", fromEmail: "noreply@seckypay.bf" } },
      { id: "int_" + randomBytes(4).toString("hex"), code: "SLACK", name: "Slack", category: "communication", description: "Alertes equipe dans Slack", enabled: false, config: { webhookUrl: "" } },
      { id: "int_" + randomBytes(4).toString("hex"), code: "SENTRY", name: "Sentry", category: "monitoring", description: "Monitoring des erreurs applicatives", enabled: false, config: { dsn: "" } },
      { id: "int_" + randomBytes(4).toString("hex"), code: "CLOUDFLARE", name: "Cloudflare", category: "monitoring", description: "Protection WAF et DDoS", enabled: false, config: { zoneId: "", apiToken: "" } },
      { id: "int_" + randomBytes(4).toString("hex"), code: "ZAPIER", name: "Zapier", category: "automation", description: "Automatisations via Zapier", enabled: false, config: { webhookUrl: "" } },
    ];
    writeFileSync(INTEG_FILE, JSON.stringify(list, null, 2), "utf8");
  }
}

export function listIntegrations(): Integration[] {
  ensureInteg();
  try { return JSON.parse(readFileSync(INTEG_FILE, "utf8")); } catch { return []; }
}
export function saveIntegrations(arr: Integration[]) {
  ensureInteg();
  writeFileSync(INTEG_FILE, JSON.stringify(arr, null, 2), "utf8");
}
export function updateIntegration(id: string, patch: Partial<Integration>): Integration | null {
  const arr = listIntegrations();
  const i = arr.find(x => x.id === id);
  if (!i) return null;
  Object.assign(i, patch);
  if (patch.enabled === true) {
    i.connectedAt = new Date().toISOString();
    i.lastError = undefined;
  }
  saveIntegrations(arr);
  return i;
}