import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_COOKIE = "seckypay_admin_session";
const MERCHANT_COOKIE = "seckypay_merchant_session";
const PUBLIC_ADMIN = ["/admin-login"];

// Pages marchand à protéger
const MERCHANT_PAGES = [
  "/dashboard",
  "/transactions",
  "/api-keys",
  "/webhooks",
  "/logs",
  "/playground",
  "/finances",
  "/rapports",
  "/facturation",
  "/compliance",
  "/equipe",
  "/marque",
  "/notifications",
  "/parametres",
  "/profil",
  "/account-pending",
];

// API marchand à protéger
const MERCHANT_APIS = [
  "/api/dashboard",
  "/api/transactions",
  "/api/keys",
  "/api/webhooks",
  "/api/logs",
  "/api/finances",
  "/api/rapports",
  "/api/facturation",
  "/api/compliance",
  "/api/accounts",
  "/api/withdrawals",
  "/api/transfers",
  "/api/beneficiaries",
  "/api/branding",
  "/api/playground",
  "/api/cash-register",
];

// Routes marchand publiques (exception)
function isPublicMerchantApi(p: string): boolean {
  if (/^\/api\/transactions\/[^/]+\/pay$/.test(p)) return true; // page de paiement client final
  return false;
}

function getSecret(): string {
  return (
    process.env.ADMIN_JWT_SECRET ||
    "seckypay-admin-DEV-INSECURE-fallback-change-me"
  );
}

function b64urlDecode(input: string): Uint8Array {
  const pad = input.length % 4 === 0 ? "" : "=".repeat(4 - (input.length % 4));
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/") + pad;
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function verifySignature(token: string): Promise<{ valid: boolean; payload?: any }> {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return { valid: false };
    const [headerB64, bodyB64, sigB64] = parts;

    const secret = getSecret();
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      enc.encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    const data = enc.encode(headerB64 + "." + bodyB64);
    const sigBytes = b64urlDecode(sigB64);
    const valid = await crypto.subtle.verify("HMAC", key, sigBytes.buffer as ArrayBuffer, data);
    if (!valid) return { valid: false };

    const payload = JSON.parse(new TextDecoder().decode(b64urlDecode(bodyB64)));
    if (!payload.exp || payload.exp < Date.now()) return { valid: false };

    return { valid: true, payload };
  } catch {
    return { valid: false };
  }
}

function addSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  response.headers.set("X-DNS-Prefetch-Control", "off");
  response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://images.unsplash.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https://images.unsplash.com https://plus.unsplash.com",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; ")
  );
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const adminSession = request.cookies.get(ADMIN_COOKIE)?.value;
  const merchantSession = request.cookies.get(MERCHANT_COOKIE)?.value;

  // ---- 1. API admin : 401 JSON si pas de session admin valide ----
  if (pathname.startsWith("/api/admin")) {
    if (!adminSession) {
      const res = NextResponse.json({ error: "unauthorized", message: "Authentification requise" }, { status: 401 });
      return addSecurityHeaders(res);
    }
    const check = await verifySignature(adminSession);
    if (!check.valid || check.payload?.role === "merchant") {
      const res = NextResponse.json({ error: "unauthorized", message: "Session invalide" }, { status: 401 });
      res.cookies.delete(ADMIN_COOKIE);
      return addSecurityHeaders(res);
    }
    return addSecurityHeaders(NextResponse.next());
  }

  // ---- 2. Pages admin : redirect vers /admin-login ----
  if (pathname.startsWith("/admin") && !PUBLIC_ADMIN.some(p => pathname === p || pathname.startsWith(p + "/"))) {
    if (!adminSession) {
      const url = new URL("/admin-login", request.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    const check = await verifySignature(adminSession);
    if (!check.valid || check.payload?.role === "merchant") {
      const url = new URL("/admin-login", request.url);
      url.searchParams.set("next", pathname);
      const res = NextResponse.redirect(url);
      res.cookies.delete(ADMIN_COOKIE);
      return res;
    }
    return addSecurityHeaders(NextResponse.next());
  }

  // ---- 3. API marchand : 401 JSON si pas de session marchand valide ----
  if (MERCHANT_APIS.some(p => pathname === p || pathname.startsWith(p + "/")) && !isPublicMerchantApi(pathname)) {
    if (!merchantSession) {
      const res = NextResponse.json({ error: "unauthorized", message: "Authentification marchand requise" }, { status: 401 });
      return addSecurityHeaders(res);
    }
    const check = await verifySignature(merchantSession);
    if (!check.valid || check.payload?.role !== "merchant") {
      const res = NextResponse.json({ error: "unauthorized", message: "Session marchand invalide" }, { status: 401 });
      res.cookies.delete(MERCHANT_COOKIE);
      return addSecurityHeaders(res);
    }
    return addSecurityHeaders(NextResponse.next());
  }

  // ---- 4. Pages marchand : redirect vers /login ----
  if (MERCHANT_PAGES.some(p => pathname === p || pathname.startsWith(p + "/"))) {
    if (!merchantSession) {
      const url = new URL("/login", request.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    const check = await verifySignature(merchantSession);
    if (!check.valid || check.payload?.role !== "merchant") {
      const url = new URL("/login", request.url);
      url.searchParams.set("next", pathname);
      const res = NextResponse.redirect(url);
      res.cookies.delete(MERCHANT_COOKIE);
      return res;
    }
    return addSecurityHeaders(NextResponse.next());
  }

  // ---- 5. Tout le reste : security headers ----
  return addSecurityHeaders(NextResponse.next());
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|logo.png|icon.png|logos|sw.js|manifest.json).*)",
  ],
};