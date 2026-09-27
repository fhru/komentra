import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/landing/hero";
import { DemoScanner } from "@/components/landing/demo-scanner";
import { FeaturesBento } from "@/components/landing/features-bento";
import { HowItWorks } from "@/components/landing/how-it-works";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col font-sans selection:bg-ember/30 selection:text-ink">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <DemoScanner />
        <FeaturesBento />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
