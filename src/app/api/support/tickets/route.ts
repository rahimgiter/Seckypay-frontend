import { NextResponse } from "next/server";
import { addTicket, listTickets } from "@/lib/support-store";

const ALLOWED = ["bug", "question", "feature", "billing", "other"] as const;
type Cat = typeof ALLOWED[number];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();
    const category = String(body.category || "other") as Cat;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "missing_fields" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    }
    if (!ALLOWED.includes(category)) {
      return NextResponse.json({ error: "invalid_category" }, { status: 400 });
    }

    const t = addTicket({ name, email, category, subject, message });
    return NextResponse.json({ ok: true, ticket: { id: t.id, createdAt: t.createdAt } }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ data: listTickets() });
}