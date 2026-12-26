import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";
import { getAll as getAllCompliance, saveDossier, ProfileType, DossierStatus, Dossier } from "./compliance-store";

export type CompanyStatus = "pending" | "active" | "suspended" | "rejected";

export type Company = {
  id: string;
  dossierId: string;
  name: string;
  profileType: ProfileType;
  city: string;
  sector: string;
  status: CompanyStatus;
  kycStatus: DossierStatus;
  volume30d: number;
  transactions30d: number;
  successRate: number;
  createdAt: string;
  approvedAt?: string;
  suspendedAt?: string;
  suspendedReason?: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "companies.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) {
    const all = getAllCompliance();
    const list: Company[] = [];
    const now = Date.now();

    if (all.startup) {
      list.push({
        id: "cmp_" + randomBytes(6).toString("hex"),
        dossierId: all.startup.id,
        name: all.startup.companyName,
        profileType: "startup",
        city: all.startup.city,
        sector: all.startup.sector,
        status: "pending",
        kycStatus: all.startup.status,
        volume30d: 320000,
        transactions30d: 28,
        successRate: 96.4,
        createdAt: all.startup.createdAt,
      });
    }
    if (all.entreprise) {
      list.push({
        id: "cmp_" + randomBytes(6).toString("hex"),
        dossierId: all.entreprise.id,
        name: all.entreprise.companyName,
        profileType: "entreprise",
        city: all.entreprise.city,
        sector: all.entreprise.sector,
        status: "pending",
        kycStatus: all.entreprise.status,
        volume30d: 1850000,
        transactions30d: 142,
        successRate: 98.6,
        createdAt: all.entreprise.createdAt,
      });
    }

    list.push({
      id: "cmp_" + randomBytes(6).toString("hex"),
      dossierId: "dos_mock_" + randomBytes(4).toString("hex"),
      name: "Boutique Wend-Panga",
      profileType: "entreprise",
      city: "Ouagadougou",
      sector: "Commerce",
      status: "active",
      kycStatus: "APPROVED_PRODUCTION",
      volume30d: 4250000,
      transactions30d: 342,
      successRate: 99.1,
      createdAt: new Date(now - 86400000 * 60).toISOString(),
      approvedAt: new Date(now - 86400000 * 45).toISOString(),
    });
    list.push({
      id: "cmp_" + randomBytes(6).toString("hex"),
      dossierId: "dos_mock_" + randomBytes(4).toString("hex"),
      name: "SARL Fast-Food Laafi",
      profileType: "entreprise",
      city: "Bobo-Dioulasso",
      sector: "Restauration",
      status: "active",
      kycStatus: "APPROVED_PRODUCTION",
      volume30d: 2100000,
      transactions30d: 189,
      successRate: 97.8,
      createdAt: new Date(now - 86400000 * 40).toISOString(),
      approvedAt: new Date(now - 86400000 * 30).toISOString(),
    });
    list.push({
      id: "cmp_" + randomBytes(6).toString("hex"),
      dossierId: "dos_mock_" + randomBytes(4).toString("hex"),
      name: "Startup Agritech Faso",
      profileType: "startup",
      city: "Ouagadougou",
      sector: "Agriculture",
      status: "active",
      kycStatus: "APPROVED_SANDBOX",
      volume30d: 85000,
      transactions30d: 12,
      successRate: 100,
      createdAt: new Date(now - 86400000 * 25).toISOString(),
      approvedAt: new Date(now - 86400000 * 15).toISOString(),
    });
    list.push({
      id: "cmp_" + randomBytes(6).toString("hex"),
      dossierId: "dos_mock_" + randomBytes(4).toString("hex"),
      name: "Societe X SARL",
      profileType: "entreprise",
      city: "Ouagadougou",
      sector: "Services",
      status: "suspended",
      kycStatus: "SUSPENDED",
      volume30d: 0,
      transactions30d: 0,
      successRate: 0,
      createdAt: new Date(now - 86400000 * 90).toISOString(),
      approvedAt: new Date(now - 86400000 * 85).toISOString(),
      suspendedAt: new Date(now - 86400000 * 5).toISOString(),
      suspendedReason: "Activite suspecte - verifications en cours",
    });

    writeFileSync(FILE, JSON.stringify(list, null, 2), "utf8");
  }
}

export function listCompanies(): Company[] {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return []; }
}

export function saveCompanies(arr: Company[]) {
  ensure();
  writeFileSync(FILE, JSON.stringify(arr, null, 2), "utf8");
}

export function getCompany(id: string): Company | undefined {
  return listCompanies().find(c => c.id === id);
}

export function updateCompany(id: string, patch: Partial<Company>): Company | null {
  const arr = listCompanies();
  const c = arr.find(x => x.id === id);
  if (!c) return null;
  Object.assign(c, patch);
  saveCompanies(arr);
  return c;
}

export function findDossierById(dossierId: string): { profile: ProfileType; dossier: Dossier } | null {
  const all = getAllCompliance();
  for (const profile of ["startup", "entreprise"] as ProfileType[]) {
    if (all[profile] && all[profile].id === dossierId) {
      return { profile, dossier: all[profile] };
    }
  }
  return null;
}

export function makeDecision(dossierId: string, decision: DossierStatus, notes?: string): Dossier | null {
  const found = findDossierById(dossierId);
  if (!found) return null;
  const { profile, dossier } = found;

  dossier.status = decision;
  dossier.decisionAt = new Date().toISOString();
  if (notes) dossier.notes = notes;
  else if (decision !== "MORE_INFO_REQUIRED") dossier.notes = undefined;

  saveDossier(profile, dossier);

  const companies = listCompanies();
  const company = companies.find(c => c.dossierId === dossierId);
  if (company) {
    company.kycStatus = decision;
    if (decision === "APPROVED_SANDBOX" || decision === "APPROVED_PRODUCTION") {
      company.status = "active";
      company.approvedAt = new Date().toISOString();
    } else if (decision === "REJECTED") {
      company.status = "rejected";
    }
    saveCompanies(companies);
  }

  return dossier;
}

export function listPendingOnboarding(): Array<{ dossier: Dossier; company?: Company; profile: ProfileType }> {
  const all = getAllCompliance();
  const companies = listCompanies();
  const pending: Array<{ dossier: Dossier; company?: Company; profile: ProfileType }> = [];

  for (const profile of ["startup", "entreprise"] as ProfileType[]) {
    const d = all[profile];
    if (!d) continue;
    if (["SUBMITTED", "UNDER_REVIEW", "MORE_INFO_REQUIRED"].includes(d.status)) {
      pending.push({
        dossier: d,
        company: companies.find(c => c.dossierId === d.id),
        profile,
      });
    }
  }

  return pending.sort((a, b) => {
    const da = a.dossier.submittedAt || a.dossier.createdAt;
    const db = b.dossier.submittedAt || b.dossier.createdAt;
    return da.localeCompare(db);
  });
}