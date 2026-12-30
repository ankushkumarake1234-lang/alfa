import { COMPANY } from "@/config/company";
import { buildPageMetadata } from "@/config/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { ManufacturingJourneySection } from "@/components/home/ManufacturingJourneySection";
import { ServicesShowcaseSection } from "@/components/home/ServicesShowcaseSection";
import { InfrastructureShowcaseSection } from "@/components/home/InfrastructureShowcaseSection";
import { QualitySection } from "@/components/home/QualitySection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { GalleryShowcaseSection } from "@/components/home/GalleryShowcaseSection";
import { QuoteSection } from "@/components/home/QuoteSection";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = {
  ...buildPageMetadata({
    title: "Engineered for Precision. Built for Performance.",
    description: COMPANY.shortDescription,
    path: "/",
  }),
  title: {
    absolute: `${COMPANY.name} | Precision Tooling & Engineering Services`,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <ManufacturingJourneySection />
      <ServicesShowcaseSection />
      <InfrastructureShowcaseSection />
      <QualitySection />
      <WhyChooseSection />
      <IndustriesSection />
      <GalleryShowcaseSection />
      <QuoteSection />
      <ContactSection />
    </>
  );
}
