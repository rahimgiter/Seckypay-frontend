import { signToken, verifyToken, hashPassword, verifyPassword } from "./auth-store";

export const MERCHANT_SESSION_COOKIE = "seckypay_merchant_session";
export const MERCHANT_SESSION_TTL_MIN = 60 * 24 * 7; // 7 jours

export type MerchantSessionPayload = {
  adminId: string; // réutilisé pour stocker merchantId
  email: string;
  role: "merchant";
  name: string;
  iat: number;
  exp: number;
};

export function signMerchantToken(user: { id: string; email: string; fullName: string }): string {
  return signToken(
    { adminId: user.id, email: user.email, role: "merchant", name: user.fullName },
    MERCHANT_SESSION_TTL_MIN
  );
}

export function verifyMerchantToken(token: string | undefined | null): MerchantSessionPayload | null {
  const payload = verifyToken(token);
  if (!payload) return null;
  if (payload.role !== "merchant") return null;
  return payload as MerchantSessionPayload;
}

export { hashPassword, verifyPassword };