import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Platforms } from "@/components/sections/platforms";
import { Infrastructure } from "@/components/sections/infrastructure";
import { Security } from "@/components/sections/security";
import { Partners } from "@/components/sections/partners";
import { SmartCity } from "@/components/sections/smart-city";
import { Cases } from "@/components/sections/cases";
import { CtaContact } from "@/components/sections/cta-contact";
import { dtexSchema, jsonLd, parkingCashSchema } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Platforms />
        <Infrastructure />
        <Security />
        <Partners />
        <SmartCity />
        <Cases />
        <CtaContact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(dtexSchema)}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(parkingCashSchema)}
      />
    </>
  );
}
