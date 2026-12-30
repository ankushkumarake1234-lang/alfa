import { COMPANY } from "@/config/company";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Panel } from "@/components/ui/Panel";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Button } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: "About",
  description: `Company profile shell for ${COMPANY.name}, located in ${COMPANY.locationShort}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="About"
        eyebrow="Company Profile"
        title={`About ${COMPANY.name}`}
        description="Structured route shell awaiting verified company history, leadership details, and authentic facility photographs from ALFA Engineering."
      />

      <Section surface="elevated">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <Panel accent corners>
                <h2 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                  Verified Details Only
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-metallic-silver sm:text-base">
                  In accordance with Phase 1 project standards, no founding
                  year, headcount, client roster, or certification claims have
                  been fabricated. Verified company information currently
                  configured:
                </p>
                <dl className="mt-6 space-y-3 border-t border-metallic-silver/15 pt-4 text-sm">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <dt className="text-metallic-silver">Company</dt>
                    <dd className="font-semibold text-white">{COMPANY.name}</dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <dt className="text-metallic-silver">Location</dt>
                    <dd className="font-semibold text-white">
                      {COMPANY.locationShort}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                    <dt className="text-metallic-silver">Primary Services</dt>
                    <dd className="font-semibold text-white">
                      {COMPANY.services.length} Listed Services
                    </dd>
                  </div>
                </dl>
              </Panel>

              <div className="flex flex-wrap gap-3">
                <Button href="/services" variant="primary">
                  View Services
                </Button>
                <Button href="/contact" variant="outline">
                  Contact Us
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaPlaceholder
                kind="photo"
                aspect="4/3"
                label="Facility Exterior / Team Photo"
                expectedPath="/images/gallery/about-facility.jpg"
                description="Replace this placeholder with an authentic ALFA Engineering facility photograph in Phase 2."
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
