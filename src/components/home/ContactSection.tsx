import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";

export function ContactSection() {
  return (
    <section
      id="quote-form"
      className="relative scroll-mt-24 bg-pure-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div
          id="contact"
          className="grid scroll-mt-24 grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-carbon-black">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
                  aria-hidden="true"
                />
                <span>Contact &amp; Enquiry</span>
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-primary-text">
                Connect with {COMPANY.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-secondary-text">
                Use the form to validate your enquiry details, or reach us
                directly using the confirmed Bhosari, Pune workshop details
                below.
              </p>

              <address className="mt-8 space-y-6 not-italic">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-industrial-yellow text-carbon-black">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-text">
                      Workshop address
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-primary-text">
                      {COMPANY.address.full}
                    </p>
                    <a
                      href={COMPANY.address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-text underline decoration-industrial-yellow decoration-2 underline-offset-4 hover:text-secondary-text"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-industrial-yellow text-carbon-black">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-text">
                      Phone
                    </h3>
                    <div className="mt-1 flex flex-col gap-1">
                      {COMPANY.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="text-base font-semibold text-primary-text hover:underline"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-industrial-yellow text-carbon-black">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-text">
                      Email
                    </h3>
                    <a
                      href={COMPANY.email.href}
                      className="mt-1 block break-all text-base font-semibold text-primary-text hover:underline"
                    >
                      {COMPANY.email.address}
                    </a>
                  </div>
                </div>
              </address>
            </div>

            <div className="border-t border-border-neutral pt-6">
              <Button
                href={COMPANY.whatsapp.url}
                variant="secondary"
                size="md"
                external
              >
                <MessageCircle className="h-4 w-4 text-industrial-yellow" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </Button>
            </div>
          </div>

          <div className="rounded-[24px] border border-border-neutral bg-off-white p-6 shadow-[0_8px_24px_rgba(21,23,25,0.04)] sm:p-8 lg:col-span-7 lg:p-10">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text">
              Send your requirements
            </h3>
            <p className="mt-1 mb-6 text-sm text-secondary-text">
              Frontend validation only — backend integration is not enabled yet.
            </p>
            <QuoteRequestForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
