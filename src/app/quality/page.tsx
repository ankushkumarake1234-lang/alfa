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
        title="Quality assurance and inspection"
        description="Structured inspection habits and transparent reporting — presenting only verified documentation with zero assumed certifications or tolerances."
      />

      <Section surface="white" bordered>
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-primary-text">
                Precision manufacturing practices
              </h2>
              <p className="max-w-prose text-base leading-relaxed text-secondary-text sm:text-[1.0625rem]">
                Dependable press tools, moulds, and fixtures come from careful
                datum consistency across every operation — from squaring raw
                stock through final assembly checks.
              </p>
              <p className="max-w-prose text-sm leading-relaxed text-secondary-text sm:text-base">
                Every stage is reviewed against customer drawings and stated
                functional clearances. Numerical tolerance claims, CMM lists, or
                ISO accreditation marks are intentionally omitted until verified
                documents are supplied by {COMPANY.name}.
              </p>
              <div className="pt-2">
                <Button href="/contact" variant="primary" size="md">
                  Enquire about quality requirements
                </Button>
              </div>
            </div>

            <figure className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-border-neutral bg-steel-grey shadow-[0_16px_38px_rgba(21,23,25,0.08)]">
                <Image
                  src="/images/quality/metrology-inspection.jpg"
                  alt="Representative precision inspection setup with dial test indicator and gauge blocks"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-secondary-text">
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
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-carbon-black">
              <span
                className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
                aria-hidden="true"
              />
              <span>Inspection Workflow</span>
            </p>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-[-0.02em] text-primary-text">
              Step-by-step control
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PRACTICES.map((item) => (
              <div
                key={item.code}
                className="rounded-[16px] border border-border-neutral bg-pure-white p-6 shadow-[0_4px_14px_rgba(21,23,25,0.04)]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-industrial-yellow text-xs font-bold text-carbon-black">
                  {item.code}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-primary-text">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section surface="off-white">
        <Container>
          <div className="mb-8 max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text sm:text-3xl">
              Certificate viewing area
            </h2>
            <p className="mt-2 text-sm text-secondary-text">
              Reserved strictly for verified, client-supplied certificates and
              calibration records. No unverified badges or placeholder
              certificate numbers are displayed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {QUALITY_CERTIFICATE_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex min-h-48 flex-col justify-between rounded-[16px] border border-dashed border-border-neutral bg-pure-white p-6"
              >
                <div className="flex items-center justify-between">
                  <FileCheck2
                    className="h-6 w-6 text-secondary-text"
                    aria-hidden="true"
                  />
                  <span className="rounded-full bg-steel-grey px-3 py-1 text-[11px] font-medium text-secondary-text">
                    No document uploaded
                  </span>
                </div>

                <div className="mt-8 space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-primary-text">
                    {slot.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary-text">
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
