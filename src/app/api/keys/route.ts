import { NextResponse } from "next/server";
import { listKeys, createKey, maskSecret } from "@/lib/apikeys-store";

export async function GET() {
  const keys = listKeys().map(k => ({
    id: k.id,
    env: k.env,
    name: k.name,
    publicKey: k.publicKey,
    secretMasked: maskSecret(k.secretKey),
    createdAt: k.createdAt,
    lastUsedAt: k.lastUsedAt,
  }));
  return NextResponse.json({ data: keys });
}

export async function POST(req: Request) {
  const body = await req.json();
  const env = body.env === "live" ? "live" : "sandbox";
  const name = typeof body.name === "string" ? body.name : "";
  const k = createKey(env, name);
  return NextResponse.json({
    data: {
      id: k.id,
      env: k.env,
      name: k.name,
      publicKey: k.publicKey,
      secretKey: k.secretKey,
      createdAt: k.createdAt,
    },
  }, { status: 201 });
}