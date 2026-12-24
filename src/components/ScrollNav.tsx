"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowDown } from "lucide-react";

const HIDE_ON = [
  "/admin",
  "/admin-login",
  "/login",
  "/signup",
  "/forgot-password",
];

function shouldHide(path: string): boolean {
  return HIDE_ON.some((h) => path === h || path.startsWith(h + "/"));
}

export default function ScrollNav() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);
  const [showBottom, setShowBottom] = useState(false);

  useEffect(() => {
    if (shouldHide(pathname)) {
      setShowTop(false);
      setShowBottom(false);
      return;
    }
    function onScroll() {
      const y = window.scrollY;
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const nearBottom = y >= maxY - 400;
      setShowTop(y > 400);
      setShowBottom(y > 200 && !nearBottom);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  if (shouldHide(pathname)) return null;
  if (!showTop && !showBottom) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2 pointer-events-none">
      {showBottom && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "smooth",
            })
          }
          className="pointer-events-auto w-11 h-11 rounded-full bg-white border border-neutral-200 shadow-lg flex items-center justify-center text-secky-blue-900 hover:bg-neutral-50 hover:shadow-xl transition-all"
          aria-label="Aller en bas"
          title="Aller en bas"
        >
          <ArrowDown size={18} />
        </button>
      )}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="pointer-events-auto w-11 h-11 rounded-full bg-secky-blue-600 text-white shadow-lg shadow-secky-blue-600/30 flex items-center justify-center hover:bg-secky-blue-800 hover:shadow-xl transition-all"
          aria-label="Retour en haut"
          title="Retour en haut"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}