import { NextResponse } from "next/server";
import { addUser, getUserByEmail } from "@/lib/users-store";
import { signMerchantToken, MERCHANT_SESSION_COOKIE, MERCHANT_SESSION_TTL_MIN } from "@/lib/merchant-auth-store";
import { upsertDossierFromSignup } from "@/lib/compliance-store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    const profileType = body.profileType === "startup" || body.profileType === "entreprise" ? body.profileType : null;

    if (!email || !password || !fullName || !phone || !profileType) {
      return NextResponse.json({ error: "missing_fields" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    }
    if (password.length < 10) {
      return NextResponse.json({ error: "password_too_short", message: "Le mot de passe doit contenir au moins 10 caractères." }, { status: 400 });
    }
    if (await getUserByEmail(email)) {
      return NextResponse.json({ error: "email_taken", message: "Un compte existe déjà avec cet email." }, { status: 409 });
    }

    const profileData = {
      companyName: body.companyName || "",
      projectName: body.projectName || "",
      projectDescription: body.projectDescription || "",
      projectUrl: body.projectUrl || "",
      githubUrl: body.githubUrl || "",
      whyNeedApi: body.whyNeedApi || "",
      estimatedVolume: body.estimatedVolume || "",
      idType: body.idType || "",
      idNumber: body.idNumber || "",
      sector: body.sector || "",
      city: body.city || "",
      rccm: body.rccm || "",
      ifu: body.ifu || "",
      referralSource: body.referralSource || "",
      referralOther: body.referralOther || "",
    };

    const user = await addUser({ email, password, fullName, phone, profileType, profileData });
    upsertDossierFromSignup(profileType, { ...profileData, fullName, email, phone });

    const token = signMerchantToken({ id: user.id, email: user.email, fullName: user.fullName });

    const res = NextResponse.json({
      ok: true,
      user: { id: user.id, email: user.email, fullName: user.fullName, profileType: user.profileType },
    }, { status: 201 });

    res.cookies.set(MERCHANT_SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: MERCHANT_SESSION_TTL_MIN * 60,
      path: "/",
    });

    return res;
  } catch (err: any) {
    console.error("[POST /api/auth/merchant/signup] ERROR:", err?.message || err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}