import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

export type SupportTicketCategory = "bug" | "question" | "feature" | "billing" | "other";
export type SupportTicketStatus = "open" | "in_progress" | "closed";

export type SupportTicket = {
  id: string;
  name: string;
  email: string;
  category: SupportTicketCategory;
  subject: string;
  message: string;
  status: SupportTicketStatus;
  createdAt: string;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const FILE = join(DATA_DIR, "support-tickets.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(FILE)) writeFileSync(FILE, "[]", "utf8");
}

export function listTickets(): SupportTicket[] {
  ensure();
  try { return JSON.parse(readFileSync(FILE, "utf8")); } catch { return []; }
}

export function addTicket(input: {
  name: string;
  email: string;
  category: SupportTicketCategory;
  subject: string;
  message: string;
}): SupportTicket {
  ensure();
  const arr = listTickets();
  const t: SupportTicket = {
    id: "tkt_" + randomBytes(6).toString("hex"),
    name: input.name,
    email: input.email,
    category: input.category,
    subject: input.subject,
    message: input.message,
    status: "open",
    createdAt: new Date().toISOString(),
  };
  arr.push(t);
  writeFileSync(FILE, JSON.stringify(arr, null, 2), "utf8");
  return t;
}