import { COMPANY } from "@/config/company";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Panel } from "@/components/ui/Panel";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

export const metadata = buildPageMetadata({
  title: "Quality",
  description: `Quality assurance page shell for ${COMPANY.name}.`,
  path: "/quality",
});

export default function QualityPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Quality"
        eyebrow="Standards & Inspection"
        title="Quality Assurance"
        description="Structured layout reserved for ALFA Engineering's verified inspection workflow, measuring instruments, and quality documentation."
      />

      <Section surface="elevated">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Panel accent corners className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                Certifications & Tolerances Not Assumed
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-metallic-silver sm:text-base">
                This Phase 1 shell intentionally omits ISO badges, tolerance
                numbers, and inspection equipment lists until verified copies
                and specifications are supplied by ALFA Engineering.
              </p>
            </Panel>

            <div className="lg:col-span-6">
              <MediaPlaceholder
                kind="photo"
                aspect="16/9"
                label="Inspection & Metrology Slot"
                expectedPath="/images/quality/inspection-station.jpg"
                description="Reserved for verified inspection photography."
              />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
