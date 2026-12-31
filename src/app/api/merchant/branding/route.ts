import { NextResponse } from "next/server";
import { MERCHANT_SESSION_COOKIE, verifyMerchantToken } from "@/lib/merchant-auth-store";
import { getUserById } from "@/lib/users-store";
import { getOrInitBrand, upsertBrand } from "@/lib/merchant-brand-store";

function getSession(req: Request) {
  const cookie = req.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(MERCHANT_SESSION_COOKIE + "=([^;]+)"));
  const token = match?.[1];
  return verifyMerchantToken(token);
}

export async function GET(req: Request) {
  const payload = getSession(req);
  if (!payload) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const user = await getUserById(payload.adminId);
  if (!user) return NextResponse.json({ error: "user_not_found" }, { status: 401 });

  const companyName = user.profileData?.companyName || user.profileData?.projectName || user.fullName;
  const brand = await getOrInitBrand(user.id, companyName);

  return NextResponse.json({
    branding: brand,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      profileType: user.profileType,
    },
  });
}

export async function PATCH(req: Request) {
  try {
    const payload = getSession(req);
    if (!payload) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

    const body = await req.json();
    const patch: any = {};
    if (typeof body.brandName === "string") {
      const v = body.brandName.trim();
      if (v.length > 0 && v.length <= 80) patch.brandName = v;
    }
    if (typeof body.primaryColor === "string" && /^#[0-9A-Fa-f]{6}$/.test(body.primaryColor)) patch.primaryColor = body.primaryColor;
    if (typeof body.secondaryColor === "string" && /^#[0-9A-Fa-f]{6}$/.test(body.secondaryColor)) patch.secondaryColor = body.secondaryColor;
    if (typeof body.logoDataUrl === "string") {
      if (body.logoDataUrl === "") {
        patch.logoDataUrl = ""; // remove
      } else if (body.logoDataUrl.startsWith("data:image/")) {
        if (body.logoDataUrl.length > 500 * 1024) {
          return NextResponse.json({ error: "logo_too_large", message: "Logo trop volumineux (max 500 Ko)." }, { status: 400 });
        }
        patch.logoDataUrl = body.logoDataUrl;
      }
    }
    if (typeof body.emailFooter === "string") patch.emailFooter = body.emailFooter.trim();

    const brand = await upsertBrand(payload.adminId, patch);
    return NextResponse.json({ branding: brand });
  } catch (err: any) {
    console.error("[PATCH /api/merchant/branding] ERROR:", err?.message || err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}