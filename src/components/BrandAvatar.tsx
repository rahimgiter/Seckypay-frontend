"use client";
import { useBrand } from "@/contexts/BrandContext";

type Size = "sm" | "md" | "lg" | "xl";
type Rounded = "full" | "xl" | "lg" | "md";

const SIZES: Record<Size, string> = {
  sm: "w-8 h-8 text-[10px]",
  md: "w-10 h-10 text-xs",
  lg: "w-12 h-12 text-sm",
  xl: "w-16 h-16 text-lg",
};

const RADII: Record<Rounded, string> = {
  full: "rounded-full",
  xl: "rounded-xl",
  lg: "rounded-lg",
  md: "rounded-md",
};

export default function BrandAvatar({
  size = "md",
  rounded = "full",
  showRing = false,
}: {
  size?: Size;
  rounded?: Rounded;
  showRing?: boolean;
}) {
  const { branding } = useBrand();

  const initials = (branding.brandName || "?")
    .split(/\s+/)
    .map(s => s[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (branding.logoDataUrl) {
    return (
      <div className={`${SIZES[size]} ${RADII[rounded]} overflow-hidden flex items-center justify-center bg-white border border-neutral-200 shrink-0` + (showRing ? " ring-2 ring-secky-blue-600 ring-offset-2" : "")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={branding.logoDataUrl} alt={branding.brandName} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`${SIZES[size]} ${RADII[rounded]} flex items-center justify-center text-white font-extrabold shrink-0 shadow-sm` + (showRing ? " ring-2 ring-secky-blue-600 ring-offset-2" : "")}
      style={{ backgroundImage: `linear-gradient(135deg, ${branding.primaryColor} 0%, ${branding.secondaryColor} 100%)` }}
    >
      {initials}
    </div>
  );
}