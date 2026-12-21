import { NextResponse } from "next/server";
import { listBrands, addBrand } from "@/lib/admin-meta-store";

export async function GET() {
  return NextResponse.json({ data: listBrands() });
}
export async function POST(req: Request) {
  const body = await req.json();
  const name = String(body.name || "").trim();
  if (!name) return NextResponse.json({ error: "name_required" }, { status: 400 });
  const b = addBrand({
    name,
    primaryColor: body.primaryColor || "#0049F5",
    secondaryColor: body.secondaryColor || "#00C2FD",
    domain: body.domain,
    emailFooter: body.emailFooter,
  });
  return NextResponse.json({ data: b }, { status: 201 });
}