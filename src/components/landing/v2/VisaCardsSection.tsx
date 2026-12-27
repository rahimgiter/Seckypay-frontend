"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CreditCard, Sparkles, ShieldCheck, Zap, Globe } from "lucide-react";

const FEATURES = [
  { icon: CreditCard, title: "Cartes Visa physiques", desc: "Émises avec une banque partenaire agréée" },
  { icon: Zap, title: "Cartes virtuelles instantanées", desc: "Créées en 1 clic depuis votre dashboard" },
  { icon: Globe, title: "Paiement international", desc: "Acceptées partout dans le monde" },
  { icon: ShieldCheck, title: "3D Secure & plafonds", desc: "Blocage/déblocage en temps réel" },
];

export default function VisaCardsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: dx, y: dy });
  }

  return (
    <section id="cartes" className="relative py-24 md:py-32 overflow-hidden bg-secky-blue-900 text-white">
      <div className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-secky-cyan-400/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-48 -right-48 w-[700px] h-[700px] bg-secky-blue-600/30 rounded-full blur-[130px] pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-secky-cyan-400">
              <Sparkles size={12} />
              Bientôt · 2027
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Vos paiements,
              <br />
              <span className="bg-gradient-to-r from-secky-cyan-400 via-white to-secky-cyan-400 bg-clip-text text-transparent">
                sur carte Visa.
              </span>
            </h2>

            <p className="mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-lg">
              Cartes <strong className="text-white font-bold">Visa physiques</strong> et{" "}
              <strong className="text-white font-bold">cartes virtuelles instantanées</strong> pour payer partout dans le monde. Émises en partenariat avec une banque agréée au Burkina Faso.
            </p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <li key={f.title} className="flex items-start gap-3">
                    <div className="mt-0.5 w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-secky-cyan-400 shrink-0">
                      <Icon size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-tight">{f.title}</p>
                      <p className="text-xs text-white/60 mt-0.5 leading-snug">{f.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/support"
                className="inline-flex items-center gap-1.5 h-12 px-6 bg-white text-secky-blue-900 font-bold text-sm rounded-xl hover:bg-white/90 transition-all shadow-lg shadow-black/20"
              >
                Être notifié au lancement
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/aide"
                className="inline-flex items-center gap-1.5 h-12 px-6 bg-white/5 border border-white/20 text-white font-bold text-sm rounded-xl hover:bg-white/10 transition-all backdrop-blur-md"
              >
                En savoir plus
              </Link>
            </div>
          </div>

          <div
            ref={containerRef}
            onMouseMove={onMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            className="relative h-[440px] sm:h-[520px] md:h-[560px] flex items-center justify-center"
            style={{ perspective: "1500px" }}
          >
            <div
              className="hidden sm:block absolute right-0 bottom-8 pointer-events-none"
              style={{ animation: "visaFloat2 7s ease-in-out infinite" }}
            >
              <div style={{ transform: "rotate(-10deg)" }}>
                <VirtualCard />
              </div>
            </div>

            <div style={{ animation: "visaFloat1 6s ease-in-out infinite" }}>
              <div
                className="transition-transform duration-300 ease-out will-change-transform"
                style={{
                  transform: `rotateX(${(-tilt.y * 10).toFixed(2)}deg) rotateY(${(tilt.x * 14).toFixed(2)}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <PhysicalCard />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes visaFloat1 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        @keyframes visaFloat2 {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        @keyframes visaShine {
          0% { transform: translateX(-150%) skewX(-20deg); }
          55% { transform: translateX(250%) skewX(-20deg); }
          100% { transform: translateX(250%) skewX(-20deg); }
        }
        .visa-card-shine {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          border-radius: inherit;
        }
        .visa-card-shine::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent);
          animation: visaShine 5s ease-in-out infinite;
          animation-delay: 1.5s;
        }
      `}</style>
    </section>
  );
}

function ChipSvg() {
  return (
    <svg width="38" height="28" viewBox="0 0 38 28" aria-hidden="true">
      <defs>
        <linearGradient id="chipG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F7DE8A" />
          <stop offset="50%" stopColor="#E3B84A" />
          <stop offset="100%" stopColor="#B98F23" />
        </linearGradient>
      </defs>
      <rect width="38" height="28" rx="5" fill="url(#chipG)" stroke="#8E6C15" strokeWidth="0.6" />
      <rect x="12" y="0" width="14" height="28" fill="none" stroke="#8E6C15" strokeWidth="0.6" />
      <rect x="0" y="9" width="38" height="10" fill="none" stroke="#8E6C15" strokeWidth="0.6" />
      <rect x="12" y="9" width="14" height="10" fill="none" stroke="#8E6C15" strokeWidth="0.6" />
    </svg>
  );
}

function Contactless() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <g fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M7 5 a4 4 0 0 1 0 10" />
        <path d="M10 3 a7 7 0 0 1 0 14" />
        <path d="M13 1.5 a10 10 0 0 1 0 17" opacity="0.5" />
      </g>
    </svg>
  );
}

function VisaWordmark({ className = "" }: { className?: string }) {
  return <span className={"font-black italic tracking-tighter " + className}>VISA</span>;
}

function PhysicalCard() {
  return (
    <div
      className="relative w-[320px] h-[200px] sm:w-[400px] sm:h-[250px] md:w-[420px] md:h-[262px] rounded-[20px] sm:rounded-[22px] overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)]"
      style={{
        background:
          "linear-gradient(135deg, #071845 0%, #0b2d80 30%, #0049F5 65%, #00C2FD 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 15%, rgba(0,194,253,0.45), transparent 45%), radial-gradient(circle at 15% 90%, rgba(255,255,255,0.18), transparent 40%)",
        }}
      />
      <div className="visa-card-shine" />

      <div className="relative h-full p-4 sm:p-5 md:p-6 flex flex-col justify-between text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-white/20 border border-white/25 backdrop-blur-sm flex items-center justify-center">
              <span className="text-[10px] font-black text-white">S</span>
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-white/80">SeckyPay</div>
              <div className="text-[9px] text-white/50 leading-tight">Banque partenaire agréée</div>
            </div>
          </div>
          <VisaWordmark className="text-lg sm:text-xl text-white/95" />
        </div>

        <div>
          <div className="flex items-center gap-2.5">
            <ChipSvg />
            <Contactless />
          </div>
          <div className="mt-3 sm:mt-4 font-mono text-[13px] sm:text-[17px] md:text-xl tracking-[0.16em] sm:tracking-[0.18em] font-semibold">
            4242&nbsp;••••&nbsp;••••&nbsp;2027
          </div>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="text-[8px] font-bold uppercase tracking-widest text-white/45 mb-0.5">Titulaire</div>
            <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider">Secky Tech</div>
          </div>
          <div>
            <div className="text-[8px] font-bold uppercase tracking-widest text-white/45 mb-0.5">Expire</div>
            <div className="text-[10px] sm:text-[11px] font-mono">12/29</div>
          </div>
          <div className="hidden sm:block">
            <div className="text-[8px] font-bold uppercase tracking-widest text-white/45 mb-0.5">Type</div>
            <div className="text-[10px] sm:text-[11px] font-bold">DEBIT</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function VirtualCard() {
  return (
    <div
      className="relative w-[240px] h-[150px] sm:w-[280px] sm:h-[175px] md:w-[300px] md:h-[188px] rounded-[16px] sm:rounded-[18px] overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]"
      style={{
        background:
          "linear-gradient(135deg, #0a0f2e 0%, #1a1f5c 40%, #0049F5 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.2]"
        style={{
          backgroundImage:
            "linear-gradient(135deg, transparent 40%, rgba(0,194,253,0.7) 50%, transparent 60%)",
        }}
      />
      <div className="visa-card-shine" />

      <div className="relative h-full p-3.5 sm:p-4 flex flex-col justify-between text-white">
        <div className="flex items-start justify-between">
          <div className="text-[9px] font-bold uppercase tracking-widest text-white/70">SeckyPay · Virtuelle</div>
          <VisaWordmark className="text-xs sm:text-sm text-white/90" />
        </div>
        <div>
          <div className="font-mono text-[11px] sm:text-sm tracking-[0.15em] font-semibold">
            ••••&nbsp;••••&nbsp;••••&nbsp;2027
          </div>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-[7px] font-bold uppercase tracking-widest text-white/40 mb-0.5">Titulaire</div>
            <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider">Secky Tech</div>
          </div>
          <div className="text-[8px] sm:text-[9px] font-mono text-white/70">12/29</div>
        </div>
      </div>
    </div>
  );
}