import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { randomBytes } from "crypto";

export type LedgerType = "collect" | "payout" | "withdraw" | "refund" | "commission" | "settlement";
export type LedgerStatus = "PENDING" | "SETTLED" | "FAILED";

export type LedgerEntry = {
  id: string;
  date: string;
  reference: string;
  type: LedgerType;
  direction: "in" | "out";
  amount: number;
  partnerFee: number;
  seckypayFee: number;
  net: number;
  status: LedgerStatus;
  balanceAfter: number;
};

export type WithdrawalStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "FAILED";
export type Withdrawal = {
  id: string;
  reference: string;
  amount: number;
  destination: { type: "mobile_money" | "bank"; operator: string; number: string; holder: string };
  status: WithdrawalStatus;
  requestedAt: string;
  processedAt: string | null;
  completedAt: string | null;
  error?: string;
};

export type Invoice = {
  id: string;
  number: string;
  period: string;
  totalTransactions: number;
  totalVolume: number;
  commissionRate: number;
  commissionAmount: number;
  vatAmount: number;
  totalDue: number;
  status: "PENDING" | "PAID" | "OVERDUE";
  issuedAt: string;
  paidAt: string | null;
};

const DATA_DIR = (process.env.DATA_DIR || join(process.cwd(), "data"));
const LEDGER_FILE = join(DATA_DIR, "ledger.json");
const WITHDRAW_FILE = join(DATA_DIR, "withdrawals.json");
const INVOICE_FILE = join(DATA_DIR, "invoices.json");

function ensure() {
  if (!existsSync(/*turbopackIgnore: true*/ DATA_DIR)) mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  if (!existsSync(LEDGER_FILE)) {
    const now = Date.now();
    const seed: LedgerEntry[] = [];
    const items = [
      { ref: "cmd-2026-00124", type: "collect" as const, amount: 15000, pf: 450, sf: 150, dir: "in" as const },
      { ref: "pay-2026-00457", type: "payout" as const, amount: 7500, pf: 150, sf: 75, dir: "out" as const },
      { ref: "cmd-2026-00123", type: "collect" as const, amount: 25000, pf: 750, sf: 250, dir: "in" as const },
      { ref: "wd-2026-00088", type: "withdraw" as const, amount: 100000, pf: 0, sf: 0, dir: "out" as const },
      { ref: "cmd-2026-00122", type: "collect" as const, amount: 8500, pf: 255, sf: 85, dir: "in" as const },
      { ref: "settle-2026-12-01", type: "settlement" as const, amount: 500000, pf: 0, sf: 0, dir: "out" as const },
      { ref: "cmd-2026-00121", type: "collect" as const, amount: 12000, pf: 360, sf: 120, dir: "in" as const },
      { ref: "refund-2026-00012", type: "refund" as const, amount: 5000, pf: 0, sf: 0, dir: "out" as const },
    ];
    let balance = 0;
    items.forEach((it, i) => {
      const net = it.dir === "in" ? it.amount - it.pf - it.sf : -(it.amount + it.pf + it.sf);
      balance += net;
      seed.push({
        id: "ldg_" + randomBytes(6).toString("hex"),
        date: new Date(now - (i + 1) * 7200000).toISOString(),
        reference: it.ref,
        type: it.type,
        direction: it.dir,
        amount: it.amount,
        partnerFee: it.pf,
        seckypayFee: it.sf,
        net,
        status: "SETTLED",
        balanceAfter: balance,
      });
    });
    writeFileSync(LEDGER_FILE, JSON.stringify(seed.reverse(), null, 2), "utf8");
  }
  if (!existsSync(WITHDRAW_FILE)) {
    const now = Date.now();
    const seed: Withdrawal[] = [
      {
        id: "wd_" + randomBytes(6).toString("hex"),
        reference: "wd-2026-00088",
        amount: 100000,
        destination: { type: "mobile_money", operator: "Orange Money", number: "+22670000000", holder: "Secky Tech SARL" },
        status: "COMPLETED",
        requestedAt: new Date(now - 86400000).toISOString(),
        processedAt: new Date(now - 82800000).toISOString(),
        completedAt: new Date(now - 79000000).toISOString(),
      },
      {
        id: "wd_" + randomBytes(6).toString("hex"),
        reference: "wd-2026-00087",
        amount: 250000,
        destination: { type: "mobile_money", operator: "Moov Money", number: "+22676000000", holder: "Secky Tech SARL" },
        status: "COMPLETED",
        requestedAt: new Date(now - 259200000).toISOString(),
        processedAt: new Date(now - 255600000).toISOString(),
        completedAt: new Date(now - 250000000).toISOString(),
      },
    ];
    writeFileSync(WITHDRAW_FILE, JSON.stringify(seed, null, 2), "utf8");
  }
  if (!existsSync(INVOICE_FILE)) {
    const now = new Date();
    const seed: Invoice[] = [];
    for (let i = 1; i <= 3; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const period = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
      const volume = 1000000 + Math.floor(Math.random() * 3000000);
      const commissionRate = 0.01;
      const commissionAmount = Math.round(volume * commissionRate);
      const vatAmount = Math.round(commissionAmount * 0.18);
      const totalDue = commissionAmount + vatAmount;
      seed.push({
        id: "inv_" + randomBytes(6).toString("hex"),
        number: "FAC-" + period + "-001",
        period,
        totalTransactions: 200 + Math.floor(Math.random() * 800),
        totalVolume: volume,
        commissionRate,
        commissionAmount,
        vatAmount,
        totalDue,
        status: i === 1 ? "PENDING" : "PAID",
        issuedAt: new Date(d.getFullYear(), d.getMonth() + 1, 1).toISOString(),
        paidAt: i === 1 ? null : new Date(d.getFullYear(), d.getMonth() + 1, 10).toISOString(),
      });
    }
    writeFileSync(INVOICE_FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

export function listLedger(): LedgerEntry[] { ensure(); try { return JSON.parse(readFileSync(LEDGER_FILE, "utf8")); } catch { return []; } }
export function listWithdrawals(): Withdrawal[] { ensure(); try { return JSON.parse(readFileSync(WITHDRAW_FILE, "utf8")); } catch { return []; } }
export function listInvoices(): Invoice[] { ensure(); try { return JSON.parse(readFileSync(INVOICE_FILE, "utf8")); } catch { return []; } }

export function addWithdrawal(amount: number, destination: Withdrawal["destination"]): Withdrawal {
  const arr = listWithdrawals();
  const w: Withdrawal = {
    id: "wd_" + randomBytes(6).toString("hex"),
    reference: "wd-" + new Date().getFullYear() + "-" + String(arr.length + 89).padStart(5, "0"),
    amount,
    destination,
    status: "PENDING",
    requestedAt: new Date().toISOString(),
    processedAt: null,
    completedAt: null,
  };
  arr.unshift(w);
  writeFileSync(WITHDRAW_FILE, JSON.stringify(arr, null, 2), "utf8");
  return w;
}

export function balances() {
  const ledger = listLedger();
  const pending = ledger.filter(l => l.status === "PENDING").reduce((s, l) => s + l.net, 0);
  const settled = ledger.filter(l => l.status === "SETTLED").reduce((s, l) => s + l.net, 0);
  const withdrawPending = listWithdrawals().filter(w => ["PENDING", "PROCESSING"].includes(w.status)).reduce((s, w) => s + w.amount, 0);
  const available = settled - withdrawPending;
  return { available, pending, settled, withdrawPending };
}