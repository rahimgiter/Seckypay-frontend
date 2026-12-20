import { NextResponse } from "next/server";
import { listCompanies } from "@/lib/admin-store";

export async function GET() {
  return NextResponse.json({ data: listCompanies() });
}