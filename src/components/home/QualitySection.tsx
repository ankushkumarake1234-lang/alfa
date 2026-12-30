import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { QUALITY_CERTIFICATE_SLOTS } from "@/config/homepage";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function QualitySection() {
  return (
    <section
      id="quality"
      className="relative border-b border-border-neutral bg-pure-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-border-neutral bg-steel-grey shadow-[0_16px_38px_rgba(21,23,25,0.08)]">
                <Image
                  src="/images/quality/metrology-inspection.jpg"
                  alt="Representative precision metrology inspection setup on a dark granite surface plate"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-secondary-text">
                <span>Metrology and inspection setup</span>
                <span>Representative visual · actual photo pending</span>
              </figcaption>
            </figure>

            <div className="lg:col-span-6">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-carbon-black">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
                  aria-hidden="true"
                />
                <span>Quality Assurance</span>
              </p>

              <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-primary-text">
                Precision verified at every stage
              </h2>

              <p className="mt-5 max-w-prose text-base leading-relaxed text-secondary-text sm:text-[1.0625rem]">
                Tooling reliability starts with disciplined datum control,
                accurate machining setups, and structured dimensional checks
                before final assembly. Each job is reviewed against customer
                drawings and functional requirements.
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border-neutral pt-5 text-[15px] text-primary-text">
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-industrial-yellow"
                  />
                  <span>In-process checks aligned with customer drawing requirements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-industrial-yellow"
                  />
                  <span>Careful verification of alignment, fitment, and surface finish</span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-industrial-yellow"
                  />
                  <span>No unverified tolerance or certification claims published</span>
                </li>
              </ul>

              <div className="mt-7">
                <Link
                  href="/quality"
                  className="inline-flex items-center gap-2 rounded-full bg-carbon-black px-5 py-2.5 text-sm font-semibold text-industrial-yellow transition-colors hover:bg-deep-charcoal"
                >
                  <span>Quality overview</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-border-neutral pt-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text">
                Certification display area
              </h3>
              <p className="text-sm text-secondary-text">
                Reserved for verified documents only — no certifications asserted.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {QUALITY_CERTIFICATE_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className="flex min-h-36 flex-col justify-between rounded-[16px] border border-dashed border-border-neutral bg-off-white p-6"
                >
                  <FileCheck2
                    className="h-5 w-5 text-secondary-text"
                    aria-hidden="true"
                  />
                  <div className="mt-5">
                    <p className="font-display text-lg font-semibold text-primary-text">
                      {slot.label}
                    </p>
                    <p className="mt-1 text-sm text-secondary-text">
                      {slot.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
