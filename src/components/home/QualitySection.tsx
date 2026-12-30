import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { QUALITY_CERTIFICATE_SLOTS } from "@/config/homepage";
import { Container } from "@/components/ui/Container";

export function QualitySection() {
  return (
    <section
      id="quality"
      className="relative border-b border-metallic-silver/15 bg-midnight-navy"
    >
      {/* Full-bleed split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative min-h-[22rem] overflow-hidden border-b border-metallic-silver/15 bg-navy-elevated lg:col-span-6 lg:min-h-[34rem] lg:border-r lg:border-b-0">
          <Image
            src="/images/quality/metrology-inspection.jpg"
            alt="Representative precision metrology inspection setup on a dark granite surface plate"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-midnight-navy/75 via-transparent to-transparent"
          />
          <p className="absolute bottom-4 left-5 font-mono text-[11px] uppercase tracking-[0.14em] text-metallic-silver">
            Representative inspection visual — actual metrology photo pending
          </p>
        </div>

        <div className="flex flex-col justify-center px-5 py-16 sm:px-10 sm:py-20 lg:col-span-6 lg:px-16 lg:py-24">
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
            <span
              className="inline-block h-[2px] w-8 bg-industrial-red"
              aria-hidden="true"
            />
            <span>Quality Assurance</span>
          </p>

          <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-5xl">
            Precision Verified at Every Stage
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-metallic-silver">
            Tooling reliability starts with disciplined datum control, accurate
            machining setups, and structured dimensional checks before final
            assembly. Each job is reviewed against customer drawings and stated
            functional requirements.
          </p>

          <ul className="mt-8 space-y-3 border-t border-metallic-silver/15 pt-6 text-sm text-white">
            <li className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 bg-industrial-red"
              />
              <span>In-process checks aligned with customer drawing requirements</span>
            </li>
            <li className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 bg-industrial-red"
              />
              <span>Careful verification of alignment, fitment, and surface finish</span>
            </li>
            <li className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 bg-industrial-red"
              />
              <span>No unverified tolerance or certification claims published</span>
            </li>
          </ul>

          <div className="mt-8">
            <Link
              href="/quality"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-metallic-silver"
            >
              <span>Quality Overview</span>
              <ArrowRight className="h-4 w-4 text-industrial-red" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Reserved Certificate Display Area */}
      <div className="border-t border-metallic-silver/15 bg-navy-elevated py-14 sm:py-16">
        <Container>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
              Certification Display Area
            </h3>
            <p className="text-xs text-metallic-silver">
              No certifications asserted — reserved for verified documents only.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {QUALITY_CERTIFICATE_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex min-h-36 flex-col justify-between border border-dashed border-metallic-silver/30 bg-midnight-navy p-5"
              >
                <FileCheck2
                  className="h-5 w-5 text-metallic-silver/60"
                  aria-hidden="true"
                />
                <div className="mt-6">
                  <p className="font-display text-lg font-semibold uppercase tracking-[0.04em] text-white">
                    {slot.label}
                  </p>
                  <p className="mt-1 text-xs text-metallic-silver">
                    {slot.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
