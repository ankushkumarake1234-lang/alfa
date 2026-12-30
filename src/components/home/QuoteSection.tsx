import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";

export function QuoteSection() {
  return (
    <section
      id="quote"
      className="relative scroll-mt-20 border-b border-metallic-silver/15 bg-navy-elevated py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
                <span
                  className="inline-block h-[2px] w-8 bg-industrial-red"
                  aria-hidden="true"
                />
                <span>Request a Quotation</span>
              </p>
              <h2 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-5xl">
                Discuss Your Next Tooling Job
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-metallic-silver sm:text-base">
                Share your component or tooling requirements to validate the
                enquiry structure. Because backend submission is not yet
                enabled, please send drawings or urgent RFQs via phone, email,
                or WhatsApp.
              </p>
            </div>

            <div className="space-y-4 border-t border-metallic-silver/15 pt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-metallic-silver">
                Direct Response Channels
              </p>
              <div className="flex flex-col gap-1.5 text-lg font-display font-semibold tracking-[0.04em] text-white">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="w-fit hover:underline"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
              <a
                href={COMPANY.email.href}
                className="block w-fit break-all text-sm text-metallic-silver hover:text-white hover:underline"
              >
                {COMPANY.email.address}
              </a>
              <div className="pt-2">
                <Button
                  href={COMPANY.whatsapp.url}
                  variant="secondary"
                  size="md"
                  external
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </Button>
              </div>
            </div>
          </div>

          <div className="border border-metallic-silver/20 bg-midnight-navy p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <QuoteRequestForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
