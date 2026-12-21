import { NextResponse } from "next/server";
import { listGlobalTx } from "@/lib/admin-meta-store";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const search = url.searchParams.get("q") || "";
  const status = url.searchParams.get("status") || "all";
  const companyId = url.searchParams.get("companyId") || "all";
  let arr = listGlobalTx();
  if (search) {
    const q = search.toLowerCase();
    arr = arr.filter(t => t.reference.toLowerCase().includes(q) || t.companyName.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q));
  }
  if (status !== "all") arr = arr.filter(t => t.status === status);
  if (companyId !== "all") arr = arr.filter(t => t.companyId === companyId);
  return NextResponse.json({ data: arr });
}