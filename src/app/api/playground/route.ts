import { NextResponse } from "next/server";
import { randomBytes } from "crypto";

function gen(prefix: string) {
  return prefix + "_" + randomBytes(6).toString("hex");
}

export async function POST(req: Request) {
  const t0 = Date.now();
  const body = await req.json().catch(() => ({}));
  const method = String(body.method || "POST").toUpperCase();
  const path = String(body.path || "").trim();
  const payload = body.payload || {};

  const requestId = gen("req");
  const latency = 80 + Math.floor(Math.random() * 400);
  await new Promise(r => setTimeout(r, latency));

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Request-Id": requestId,
    "X-SeckyPay-Sandbox": "true",
    "X-Latency-Ms": String(latency),
  };

  let status = 200;
  let response: any = {};
  let errorCode: string | undefined;

  // --- POST /v1/collect ---
  if (method === "POST" && path === "/v1/collect") {
    const amount = Number(payload.amount);
    const reference = payload.reference;
    if (!reference) { status = 422; errorCode = "MISSING_REFERENCE"; response = { error: errorCode, message: "reference is required" }; }
    else if (!amount || amount < 100) { status = 422; errorCode = "INVALID_AMOUNT"; response = { error: errorCode, message: "Le montant minimum est de 100 XOF" }; }
    else {
      const partner = Math.round(amount * 0.03);
      const secky = Math.round(amount * 0.01);
      response = {
        id: gen("tx"),
        reference,
        amount,
        currency: payload.currency || "XOF",
        channel: payload.channel || "orange_money",
        status: "CONFIRMED",
        status_label: "Paiement confirme",
        fees: { partner, seckypay: secky, total: partner + secky },
        net: amount - partner - secky,
        webhook_url: payload.callback_url || null,
        confirmed_at: new Date().toISOString(),
        idempotency_key: reference,
        _sandbox: true,
      };
      status = 201;
    }
  }
  // --- POST /v1/payout ---
  else if (method === "POST" && path === "/v1/payout") {
    const amount = Number(payload.amount);
    const beneficiary = payload.beneficiary;
    if (!beneficiary) { status = 422; errorCode = "MISSING_BENEFICIARY"; response = { error: errorCode, message: "beneficiary is required" }; }
    else if (!amount || amount < 100) { status = 422; errorCode = "INVALID_AMOUNT"; response = { error: errorCode, message: "Le montant minimum est de 100 XOF" }; }
    else {
      response = {
        id: gen("po"),
        amount,
        currency: payload.currency || "XOF",
        channel: payload.channel || "moov_money",
        beneficiary,
        status: "SUBMITTED",
        status_label: "En cours de traitement",
        estimated_completion: "5 min",
        submitted_at: new Date().toISOString(),
        _sandbox: true,
      };
      status = 201;
    }
  }
  // --- POST /v1/withdraw ---
  else if (method === "POST" && path === "/v1/withdraw") {
    const amount = Number(payload.amount);
    const destination = payload.destination;
    if (!destination) { status = 422; errorCode = "MISSING_DESTINATION"; response = { error: errorCode, message: "destination is required" }; }
    else if (!amount || amount < 1000) { status = 422; errorCode = "INVALID_AMOUNT"; response = { error: errorCode, message: "Le montant minimum est de 1 000 XOF" }; }
    else {
      response = {
        id: gen("wd"),
        amount,
        currency: payload.currency || "XOF",
        destination,
        label: payload.label || "Retrait marchand",
        status: "SUBMITTED",
        status_label: "En cours de traitement",
        submitted_at: new Date().toISOString(),
        _sandbox: true,
      };
      status = 201;
    }
  }
  // --- GET /v1/transactions ---
  else if (method === "GET" && path === "/v1/transactions") {
    const items = [
      { id: gen("tx"), reference: "cmd-2026-00123", amount: 15000, currency: "XOF", channel: "orange_money", status: "CONFIRMED" },
      { id: gen("tx"), reference: "cmd-2026-00122", amount: 8500, currency: "XOF", channel: "moov_money", status: "CONFIRMED" },
      { id: gen("tx"), reference: "cmd-2026-00121", amount: 25000, currency: "XOF", channel: "telecel_money", status: "PENDING" },
      { id: gen("tx"), reference: "cmd-2026-00120", amount: 5000, currency: "XOF", channel: "orange_money", status: "FAILED" },
    ];
    response = { data: items, total: items.length, limit: 10, page: 1, _sandbox: true };
  }
  // --- GET /v1/transactions/:id ---
  else if (method === "GET" && path.startsWith("/v1/transactions/")) {
    const id = path.split("/").pop() || "";
    response = {
      id,
      reference: "cmd-2026-00123",
      amount: 15000,
      currency: "XOF",
      channel: "orange_money",
      status: "CONFIRMED",
      fees: { partner: 450, seckypay: 150, total: 600 },
      net: 14400,
      confirmed_at: new Date().toISOString(),
      _sandbox: true,
    };
  }
  // --- Non trouve ---
  else {
    status = 404;
    errorCode = "NOT_FOUND";
    response = { error: errorCode, message: "Route inconnue : " + method + " " + path };
  }

  const duration = Date.now() - t0;
  return NextResponse.json(
    {
      status,
      statusText: status === 200 ? "OK" : status === 201 ? "Created" : status === 404 ? "Not Found" : status === 422 ? "Unprocessable Entity" : "OK",
      headers,
      body: response,
      error: errorCode,
      durationMs: duration,
    },
    { status: 200 }
  );
}