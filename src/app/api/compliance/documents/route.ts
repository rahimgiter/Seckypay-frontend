import { NextResponse } from "next/server";
import { uploadDocument, ProfileType, DocType } from "@/lib/compliance-store";

export async function POST(req: Request) {
  const body = await req.json();
  const profile = (body.profile === "startup" ? "startup" : "entreprise") as ProfileType;
  const docType = body.docType as DocType;
  const fileName = typeof body.fileName === "string" ? body.fileName : "document.pdf";
  if (!docType) return NextResponse.json({ error: "missing_doc_type" }, { status: 400 });
  const d = uploadDocument(profile, docType, fileName);
  return NextResponse.json({ data: d }, { status: 201 });
}