import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function QuoteCtaSection() {
  return (
    <section
      id="quote"
      aria-label="Request a quotation call to action"
      className="relative bg-engineering-red py-16 text-pure-white sm:py-20"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-pure-white/85">
              Request a Quotation
            </p>
            <h2 className="font-display text-3xl font-bold uppercase leading-[1.0] tracking-[0.015em] text-pure-white sm:text-4xl lg:text-[2.8rem]">
              Ready to Discuss Your Next Tooling Project?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-pure-white/90">
              Share your component drawings or tooling specifications with{" "}
              {COMPANY.name} in Bhosari, Pune for a focused engineering review.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button href="#quote-form" variant="white" size="lg">
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              href={COMPANY.phones[0]?.href ?? "/contact"}
              variant="outline-white"
              size="lg"
              external
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{COMPANY.phones[0]?.display}</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
