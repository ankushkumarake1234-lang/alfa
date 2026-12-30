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
      className="relative border-b border-border-light bg-pure-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-border-light bg-metallic-grey shadow-[0_14px_34px_rgba(16,38,61,0.1)]">
                <Image
                  src="/images/quality/metrology-inspection.jpg"
                  alt="Representative precision metrology inspection setup on a dark granite surface plate"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-dark-body">
                <span>Metrology &amp; inspection setup</span>
                <span className="font-mono text-[11px]">
                  Representative visual · actual photo pending
                </span>
              </figcaption>
            </figure>

            <div className="lg:col-span-6">
              <p className="mb-3.5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-dark-body">
                <span
                  className="inline-block h-[2px] w-8 bg-engineering-red"
                  aria-hidden="true"
                />
                <span>Quality &amp; Certification</span>
              </p>

              <h2 className="font-display text-3xl font-bold uppercase leading-[1.0] tracking-[0.015em] text-dark-heading sm:text-4xl lg:text-[2.75rem]">
                Precision Verified at Every Stage
              </h2>

              <p className="mt-5 text-base leading-relaxed text-dark-body">
                Tooling reliability starts with disciplined datum control,
                accurate machining setups, and structured dimensional checks
                before final assembly. Each job is reviewed against customer
                drawings and functional requirements.
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-border-light pt-5 text-sm text-dark-heading">
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-engineering-red"
                  />
                  <span>In-process checks aligned with customer drawing requirements</span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-engineering-red"
                  />
                  <span>Careful verification of alignment, fitment, and surface finish</span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-engineering-red"
                  />
                  <span>No unverified tolerance or certification claims published</span>
                </li>
              </ul>

              <div className="mt-7">
                <Link
                  href="/quality"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-dark-heading transition-colors hover:text-engineering-red"
                >
                  <span>Quality Overview</span>
                  <ArrowRight className="h-4 w-4 text-engineering-red" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Reserved Certificate Area */}
          <div className="mt-16 border-t border-border-light pt-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <h3 className="font-display text-2xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                Certification Display Area
              </h3>
              <p className="text-xs text-dark-body">
                No certifications asserted — reserved for verified documents only.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {QUALITY_CERTIFICATE_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className="flex min-h-34 flex-col justify-between rounded-[4px] border border-dashed border-industrial-navy/25 bg-metallic-grey p-5"
                >
                  <FileCheck2
                    className="h-5 w-5 text-industrial-navy/60"
                    aria-hidden="true"
                  />
                  <div className="mt-5">
                    <p className="font-display text-lg font-bold uppercase tracking-[0.03em] text-dark-heading">
                      {slot.label}
                    </p>
                    <p className="mt-1 text-xs text-dark-body">{slot.status}</p>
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
