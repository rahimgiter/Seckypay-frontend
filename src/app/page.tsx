import Navbar          from "@/components/landing/v2/Navbar";
import Hero            from "@/components/landing/v2/Hero";
import TrustBar        from "@/components/landing/v2/TrustBar";
import StatsBar        from "@/components/landing/v2/StatsBar";
import Pillars         from "@/components/landing/v2/Pillars";
import Flow            from "@/components/landing/v2/Flow";
import Networks        from "@/components/landing/v2/Networks";
import DevSection      from "@/components/landing/v2/DevSection";
import PricingSection  from "@/components/landing/v2/PricingSection";
import KycSection      from "@/components/landing/v2/KycSection";
import RoadmapSection  from "@/components/landing/v2/RoadmapSection";
import FinalCta        from "@/components/landing/v2/FinalCta";
import Footer          from "@/components/landing/v2/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-secky-blue-50 text-ink overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <StatsBar />
      <Pillars />
      <Flow />
      <Networks />
      <DevSection />
      <PricingSection />
      <KycSection />
      <RoadmapSection />
      <FinalCta />
      <Footer />
    </main>
  );
}