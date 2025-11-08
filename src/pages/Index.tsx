import Navigation from "@/components/Navigation";

import { Hero } from "@/components/Hero";
import TrustSection from "@/components/TrustSection"; // <-- Import yahaan hai
import WebsiteShowcase from "@/components/WebsiteShowcase";
import { Features } from "@/components/Features";
import ServicesSection from "@/components/ServicesSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { StatsSection } from "@/components/StatsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import AsSeenOn from "@/components/AsSeenOn";
import FinalCTA from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-24">
        {/* === VIDEO KE ORDER KE HISAAB SE === */}

        {/* 1. HERO SECTION */}
        <Hero />

        {/* 2. PORTFOLIO ("Work highlights") */}
        <PortfolioSection />

        {/* 3. STATS ("200+ Projects") */}
        <StatsSection />

        {/* 4. SERVICES ("Our services") */}
        <ServicesSection />

        {/* 5. FEATURES ("Here's why you can trust us") */}
        <Features />

        {/* 6. TESTIMONIALS ("Why clients love us") */}
        <TestimonialsSection />

        {/* 7. TRUST LOGOS ("As seen on") */}
        {/* ⬇️⬇️ YEH RAHA WOH SECTION ⬇️⬇️   */}
        <TrustSection />
        <AsSeenOn/>

        {/* 8. CTA 1 ("Create your website with us") */}
        <WebsiteShowcase />

      </main>
      <FinalCTA/>

      <Footer />
    </div>
  );
};

export default Index;