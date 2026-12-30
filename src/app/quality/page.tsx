import Image from "next/image";
import { FileCheck2 } from "lucide-react";
import { COMPANY } from "@/config/company";
import { QUALITY_CERTIFICATE_SLOTS } from "@/config/homepage";
import { QUALITY_PRACTICES } from "@/config/internal-pages";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: "Quality",
  description: `Quality assurance approach, inspection practices, and verified-only certification area for ${COMPANY.name}.`,
  path: "/quality",
});

export default function QualityPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Quality"
        eyebrow="Standards & Inspection"
        title="Quality Assurance & Inspection"
        description="Structured inspection habits and transparent reporting — presenting only verified documentation with zero assumed certifications or tolerances."
      />

      {/* Assurance Approach */}
      <Section surface="elevated" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.025em] text-white sm:text-4xl">
                Precision Manufacturing Practices
              </h2>
              <p className="text-base leading-relaxed text-metallic-silver sm:text-lg">
                Dependable press tools, moulds, and fixtures come from careful
                datum consistency across every operation — from squaring raw
                stock through final assembly checks.
              </p>
              <p className="text-sm leading-relaxed text-metallic-silver sm:text-base">
                Every stage is reviewed against customer drawings and stated
                functional clearances. Numerical tolerance claims, CMM lists, or
                ISO accreditation marks are intentionally omitted until verified
                documents are supplied by {COMPANY.name}.
              </p>
              <div className="pt-2">
                <Button href="/contact" variant="primary" size="md">
                  Enquire About Quality Requirements
                </Button>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-metallic-silver/20 bg-midnight-navy">
                <Image
                  src="/images/quality/metrology-inspection.jpg"
                  alt="Representative precision inspection setup with dial test indicator and gauge blocks"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-industrial-red"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-metallic-silver">
                Representative inspection setup — actual metrology photograph
                pending upload.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {/* Inspection Process */}
      <Section surface="navy" bordered>
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>Inspection Workflow</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white sm:text-4xl">
              Step-by-Step Control
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PRACTICES.map((item) => (
              <div
                key={item.code}
                className="border-t-2 border-metallic-silver/25 pt-6 transition-colors hover:border-industrial-red"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-industrial-red">
                  STAGE {item.code}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.04em] text-white sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-metallic-silver">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Verified-Only Certificate Viewer Layout */}
      <Section surface="elevated">
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white">
                Certificate Viewing Area
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-metallic-silver">
                Reserved strictly for verified, client-supplied certificates and
                calibration records. No unverified badges or placeholder
                certificate numbers are displayed.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {QUALITY_CERTIFICATE_SLOTS.map((slot) => (
              <Panel
                key={slot.id}
                className="flex min-h-52 flex-col justify-between border-dashed border-metallic-silver/35 bg-midnight-navy"
              >
                <div className="flex items-center justify-between">
                  <FileCheck2
                    className="h-6 w-6 text-metallic-silver/65"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-metallic-silver/80">
                    No document uploaded
                  </span>
                </div>

                <div className="mt-10 space-y-1.5">
                  <h3 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-white">
                    {slot.label}
                  </h3>
                  <p className="text-xs leading-relaxed text-metallic-silver">
                    {slot.status}
                  </p>
                </div>
              </Panel>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
