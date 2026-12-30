import Image from "next/image";
import { FileCheck2 } from "lucide-react";
import { COMPANY } from "@/config/company";
import { QUALITY_CERTIFICATE_SLOTS } from "@/config/homepage";
import { QUALITY_PRACTICES } from "@/config/internal-pages";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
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

      <Section surface="white" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-4xl">
                Precision Manufacturing Practices
              </h2>
              <p className="text-base leading-relaxed text-dark-body sm:text-lg">
                Dependable press tools, moulds, and fixtures come from careful
                datum consistency across every operation — from squaring raw
                stock through final assembly checks.
              </p>
              <p className="text-sm leading-relaxed text-dark-body sm:text-base">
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
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-border-light bg-metallic-grey shadow-[0_14px_34px_rgba(16,38,61,0.1)]">
                <Image
                  src="/images/quality/metrology-inspection.jpg"
                  alt="Representative precision inspection setup with dial test indicator and gauge blocks"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-dark-body">
                Representative inspection setup — actual metrology photograph
                pending upload.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section surface="grey" bordered>
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-dark-body">
              <span
                className="inline-block h-[2px] w-8 bg-engineering-red"
                aria-hidden="true"
              />
              <span>Inspection Workflow</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading sm:text-4xl">
              Step-by-Step Control
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PRACTICES.map((item) => (
              <div
                key={item.code}
                className="rounded-[4px] border-t-2 border-t-engineering-red border-x border-b border-x-border-light border-b-border-light bg-pure-white p-6 shadow-[0_4px_14px_rgba(16,38,61,0.05)]"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-engineering-red">
                  STAGE {item.code}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-[0.025em] text-dark-heading sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark-body">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="white">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-dark-heading">
              Certificate Viewing Area
            </h2>
            <p className="mt-2 text-sm text-dark-body">
              Reserved strictly for verified, client-supplied certificates and
              calibration records. No unverified badges or placeholder
              certificate numbers are displayed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {QUALITY_CERTIFICATE_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex min-h-48 flex-col justify-between rounded-[4px] border border-dashed border-industrial-navy/25 bg-metallic-grey p-6"
              >
                <div className="flex items-center justify-between">
                  <FileCheck2
                    className="h-6 w-6 text-industrial-navy/60"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-dark-body">
                    No document uploaded
                  </span>
                </div>

                <div className="mt-8 space-y-1.5">
                  <h3 className="font-display text-xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                    {slot.label}
                  </h3>
                  <p className="text-xs leading-relaxed text-dark-body">
                    {slot.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
