import Navbar         from "@/components/landing/v2/Navbar";
import Hero           from "@/components/landing/v2/Hero";
import StatsBar       from "@/components/landing/v2/StatsBar";
import Pillars        from "@/components/landing/v2/Pillars";
import Flow           from "@/components/landing/v2/Flow";
import Networks       from "@/components/landing/v2/Networks";
import DevSection     from "@/components/landing/v2/DevSection";
import KycSection     from "@/components/landing/v2/KycSection";
import PricingSection from "@/components/landing/v2/PricingSection";
import FinalCta       from "@/components/landing/v2/FinalCta";
import Footer         from "@/components/landing/v2/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-secky-blue-50 text-ink">
      <Navbar />
      <Hero />
      <StatsBar />
      <Pillars />
      <Flow />
      <Networks />
      <DevSection />
      <KycSection />
      <PricingSection />
      <FinalCta />
      <Footer />
    </main>
  );
}