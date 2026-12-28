import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

export type ProfileType = "startup" | "entreprise";
export type DossierStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "MORE_INFO_REQUIRED"
  | "APPROVED_SANDBOX"
  | "APPROVED_PRODUCTION"
  | "REJECTED"
  | "SUSPENDED";

export type DocStatus = "missing" | "uploaded" | "verified" | "rejected";
export type DocType =
  | "cnib_recto" | "cnib_verso"
  | "business_plan" | "project_screenshots"
  | "rccm" | "ifu" | "statuts"
  | "legal_rep_id" | "bank_statement"
  | "proof_of_address" | "beneficial_owner_id"
  | "settlement_proof";

export type ComplianceDoc = {
  type: DocType;
  label: string;
  required: boolean;
  status: DocStatus;
  fileName?: string;
  uploadedAt?: string;
  verifiedAt?: string;
  reason?: string;
};

export type BeneficialOwner = {
  id: string;
  fullName: string;
  role: string;
  ownershipPct: number;
  nationality: string;
  idNumber: string;
  verified: boolean;
};

export type SettlementAccount = {
  type: "bank" | "momo";
  provider: string;
  number: string;
  holderName: string;
  verified?: boolean;
};

export type Declarations = {
  sourceOfFunds?: string;
  estimatedMonthlyVolume?: number;
  averageTicket?: number;
  transactionFrequency?: "low" | "medium" | "high";
};

export type StartupExtra = {
  founderDob?: string;
  founderPresenceVerified?: boolean;
  useCase?: string;
  revenueModel?: string;
  targetUsers?: string;
  expectedFlows?: string;
  demoUrl?: string;
  noRegistrationDeclaration?: boolean;
  personalCommitment?: boolean;
  projectOwner?: string;
};

export type Dossier = {
  id: string;
  profileType: ProfileType;
  status: DossierStatus;
  companyName: string;
  rccm?: string;
  ifu?: string;
  city: string;
  sector: string;
  legalRepName: string;
  legalRepEmail: string;
  legalRepPhone: string;
  projectName?: string;
  projectDescription?: string;
  projectUrl?: string;
  documents: ComplianceDoc[];
  beneficialOwners?: BeneficialOwner[];

  // --- CDC §4.2 KYB complet ---
  legalForm?: string;
  creationDate?: string;
  country?: string;
  headquartersAddress?: string;
  legalRepRole?: string;
  legalRepAuthority?: string;
  activityDescription?: string;
  productsServices?: string;
  targetCustomers?: string;
  countriesServed?: string[];
  sectorLicenses?: string;
  websiteUrl?: string;
  appUrl?: string;
  socialPages?: string;
  refundPolicy?: string;
  supportContact?: string;
  settlementAccount?: SettlementAccount;
  declarations?: Declarations;

  // --- CDC §4.3 Startup ---
  startup?: StartupExtra;

  createdAt: string;
  submittedAt?: string;
  reviewedAt?: string;
  decisionAt?: string;
  expiresAt?: string;
  notes?: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "compliance.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) {
    const now = new Date();
    const expires = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());

    const startup: Dossier = {
      id: "dos_" + randomBytes(6).toString("hex"),
      profileType: "startup",
      status: "UNDER_REVIEW",
      companyName: "Startup Test",
      city: "Ouagadougou",
      sector: "Fintech",
      legalRepName: "Awa Ouedraogo",
      legalRepEmail: "demo@startuptest.bf",
      legalRepPhone: "+22670000000",
      projectName: "Startup Test",
      projectDescription: "Application de paiement mobile pour les petits commerces du Burkina Faso.",
      projectUrl: "https://startuptest.bf",
      documents: [
        { type: "cnib_recto", label: "CNIB - Recto", required: true, status: "verified", fileName: "cnib_recto.pdf", uploadedAt: new Date(now.getTime() - 86400000 * 5).toISOString(), verifiedAt: new Date(now.getTime() - 86400000 * 3).toISOString() },
        { type: "cnib_verso", label: "CNIB - Verso", required: true, status: "verified", fileName: "cnib_verso.pdf", uploadedAt: new Date(now.getTime() - 86400000 * 5).toISOString(), verifiedAt: new Date(now.getTime() - 86400000 * 3).toISOString() },
        { type: "business_plan", label: "Business plan", required: false, status: "uploaded", fileName: "startuptest_bp.pdf", uploadedAt: new Date(now.getTime() - 86400000 * 4).toISOString() },
        { type: "project_screenshots", label: "Captures d'ecran projet", required: false, status: "uploaded", fileName: "screenshots.zip", uploadedAt: new Date(now.getTime() - 86400000 * 4).toISOString() },
      ],
      startup: {
        founderDob: "1995-06-15",
        founderPresenceVerified: true,
        useCase: "Encaissement pour petits commerces via QR code et USSD.",
        revenueModel: "Commission 1% sur transactions.",
        targetUsers: "Commercants, boutiques de quartier.",
        expectedFlows: "200 transactions/mois, panier moyen 5 000 XOF.",
        demoUrl: "https://demo.startuptest.bf",
        noRegistrationDeclaration: true,
        personalCommitment: true,
        projectOwner: "Awa Ouedraogo",
      },
      declarations: {
        sourceOfFunds: "Apport personnel + revenus activite",
        estimatedMonthlyVolume: 1500000,
        averageTicket: 5000,
        transactionFrequency: "medium",
      },
      createdAt: new Date(now.getTime() - 86400000 * 6).toISOString(),
      submittedAt: new Date(now.getTime() - 86400000 * 4).toISOString(),
      reviewedAt: new Date(now.getTime() - 86400000 * 2).toISOString(),
      expiresAt: expires.toISOString(),
    };

    const entreprise: Dossier = {
      id: "dos_" + randomBytes(6).toString("hex"),
      profileType: "entreprise",
      status: "MORE_INFO_REQUIRED",
      companyName: "SARL Ecole Les Lauriers",
      rccm: "BF-BB-01-2026-B13-00460",
      ifu: "00302321V",
      city: "Ouagadougou",
      sector: "Education",
      legalRepName: "Aminata Ouedraogo",
      legalRepEmail: "aminata@leslauriers.bf",
      legalRepPhone: "+22676000000",
      legalForm: "SARL",
      creationDate: "2020-09-12",
      country: "Burkina Faso",
      headquartersAddress: "Avenue Kwame Nkrumah, Secteur 4, Ouagadougou",
      legalRepRole: "Gerante",
      legalRepAuthority: "Representante legale et gerante associee majoritaire",
      activityDescription: "Etablissement prive d'enseignement primaire et secondaire.",
      productsServices: "Frais de scolarite, cantine, transport scolaire.",
      targetCustomers: "Familles de Ouagadougou, entreprises pour scolarisation enfants du personnel.",
      countriesServed: ["Burkina Faso"],
      sectorLicenses: "Agrement MENA n°2020-045",
      websiteUrl: "https://leslauriers.bf",
      appUrl: "",
      socialPages: "https://facebook.com/ecoleleslauriers",
      refundPolicy: "Remboursement possible jusqu'a 30 jours apres inscription, au prorata.",
      supportContact: "support@leslauriers.bf",
      settlementAccount: {
        type: "bank",
        provider: "BOA Burkina",
        number: "BF042 01001 000123456789",
        holderName: "SARL Ecole Les Lauriers",
        verified: true,
      },
      declarations: {
        sourceOfFunds: "Frais de scolarite annuels + subventions",
        estimatedMonthlyVolume: 8500000,
        averageTicket: 25000,
        transactionFrequency: "high",
      },
      documents: [
        { type: "rccm", label: "RCCM", required: true, status: "verified", fileName: "rccm.pdf", uploadedAt: new Date(now.getTime() - 86400000 * 10).toISOString(), verifiedAt: new Date(now.getTime() - 86400000 * 7).toISOString() },
        { type: "ifu", label: "IFU", required: true, status: "verified", fileName: "ifu.pdf", uploadedAt: new Date(now.getTime() - 86400000 * 10).toISOString(), verifiedAt: new Date(now.getTime() - 86400000 * 7).toISOString() },
        { type: "statuts", label: "Statuts de la societe", required: true, status: "uploaded", fileName: "statuts.pdf", uploadedAt: new Date(now.getTime() - 86400000 * 10).toISOString() },
        { type: "legal_rep_id", label: "Piece d'identite - Representant legal", required: true, status: "rejected", fileName: "cnib_rep.pdf", uploadedAt: new Date(now.getTime() - 86400000 * 8).toISOString(), reason: "Document illisible. Merci de renvoyer une version plus nette." },
        { type: "bank_statement", label: "Releve bancaire", required: true, status: "missing" },
        { type: "proof_of_address", label: "Justificatif de domicile", required: false, status: "missing" },
      ],
      beneficialOwners: [
        { id: "bo_" + randomBytes(4).toString("hex"), fullName: "Aminata Ouedraogo", role: "Gerante", ownershipPct: 60, nationality: "Burkinabe", idNumber: "B12345678", verified: true },
        { id: "bo_" + randomBytes(4).toString("hex"), fullName: "Ibrahim Sawadogo", role: "Associe", ownershipPct: 40, nationality: "Burkinabe", idNumber: "B87654321", verified: false },
      ],
      createdAt: new Date(now.getTime() - 86400000 * 11).toISOString(),
      submittedAt: new Date(now.getTime() - 86400000 * 9).toISOString(),
      reviewedAt: new Date(now.getTime() - 86400000 * 6).toISOString(),
      notes: "Merci de fournir un releve bancaire recent (moins de 3 mois) et une piece d'identite du representant lisible.",
      expiresAt: expires.toISOString(),
    };

    writeFileSync(FILE, JSON.stringify({ startup, entreprise }, null, 2), "utf8");
  }
}

export function getAll(): Record<ProfileType, Dossier> {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return {} as any; }
}

export function getDossier(profile: ProfileType): Dossier {
  return getAll()[profile];
}

export function saveDossier(profile: ProfileType, d: Dossier) {
  ensure();
  const all = getAll();
  all[profile] = d;
  writeFileSync(FILE, JSON.stringify(all, null, 2), "utf8");
}

export function uploadDocument(profile: ProfileType, docType: DocType, fileName: string): Dossier {
  const d = getDossier(profile);
  const doc = d.documents.find(x => x.type === docType);
  if (doc) {
    doc.status = "uploaded";
    doc.fileName = fileName;
    doc.uploadedAt = new Date().toISOString();
    doc.reason = undefined;
  }
  saveDossier(profile, d);
  return d;
}

// Whitelist des champs editables par le marchand (exclut id, status, docs, BO, timestamps...)
const EDITABLE_FIELDS: Array<keyof Dossier> = [
  "companyName", "rccm", "ifu", "city", "sector",
  "legalRepName", "legalRepEmail", "legalRepPhone",
  "projectName", "projectDescription", "projectUrl",
  "legalForm", "creationDate", "country", "headquartersAddress",
  "legalRepRole", "legalRepAuthority",
  "activityDescription", "productsServices", "targetCustomers",
  "countriesServed", "sectorLicenses",
  "websiteUrl", "appUrl", "socialPages", "refundPolicy", "supportContact",
  "settlementAccount", "declarations", "startup", "beneficialOwners",
];

export function updateDossierInfo(profile: ProfileType, patch: Partial<Dossier>): Dossier {
  const d = getDossier(profile);
  for (const k of EDITABLE_FIELDS) {
    if (k in patch) {
      if (k === "beneficialOwners") {
        const bos = ((patch as any).beneficialOwners || []).map((bo: any) => ({
          ...bo,
          verified: false, // security: le marchand ne peut pas s'auto-verifier
        }));
        (d as any)[k] = bos;
      } else {
        (d as any)[k] = (patch as any)[k];
      }
    }
  }
  saveDossier(profile, d);
  return d;
}
export function upsertDossierFromSignup(profile: ProfileType, data: any): Dossier {
  const d = getDossier(profile);
  if (!d) return d;
  if (data.companyName) d.companyName = data.companyName;
  if (data.projectName) d.projectName = data.projectName;
  if (data.projectDescription) d.projectDescription = data.projectDescription;
  if (data.projectUrl) d.projectUrl = data.projectUrl;
  if (data.sector) d.sector = data.sector;
  if (data.city) d.city = data.city;
  if (data.rccm) d.rccm = data.rccm;
  if (data.ifu) d.ifu = data.ifu;
  if (data.fullName) d.legalRepName = data.fullName;
  if (data.email) d.legalRepEmail = data.email;
  if (data.phone) d.legalRepPhone = data.phone;
  d.status = "SUBMITTED";
  d.submittedAt = new Date().toISOString();
  saveDossier(profile, d);
  return d;
}