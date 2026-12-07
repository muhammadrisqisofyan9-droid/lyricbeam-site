import { Cta } from "@/components/cta";
import { DemoSection } from "@/components/demo-section";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Shortcuts } from "@/components/shortcuts";
import { Steps } from "@/components/steps";
import { TrustStrip } from "@/components/trust-strip";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <Features />
        <DemoSection />
        <Steps />
        <Shortcuts />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
