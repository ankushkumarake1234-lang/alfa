import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function QuoteCtaSection() {
  return (
    <section
      id="quote"
      aria-label="Request a quotation call to action"
      className="relative bg-industrial-yellow py-16 text-carbon-black sm:py-20"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-carbon-black/80">
              Request a quotation
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.08] tracking-[-0.025em] text-carbon-black">
              Ready to discuss your next tooling project?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-carbon-black/85">
              Share your component drawings or tooling specifications with{" "}
              {COMPANY.name} in Bhosari, Pune for a focused engineering review.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button href="#quote-form" variant="secondary" size="lg">
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4 text-industrial-yellow" aria-hidden="true" />
            </Button>
            <Button
              href={COMPANY.phones[0]?.href ?? "/contact"}
              variant="outline-black"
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
