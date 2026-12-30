import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";

export function ContactSection() {
  return (
    <section
      id="quote-form"
      className="relative scroll-mt-20 bg-pure-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div
          id="contact"
          className="grid scroll-mt-24 grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left column — confirmed contact details */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="mb-3.5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-dark-body">
                <span
                  className="inline-block h-[2px] w-8 bg-engineering-red"
                  aria-hidden="true"
                />
                <span>Contact &amp; Enquiry</span>
              </p>
              <h2 className="font-display text-3xl font-bold uppercase leading-[1.0] tracking-[0.015em] text-dark-heading sm:text-4xl">
                Connect With {COMPANY.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-dark-body">
                Use the form to validate your enquiry details, or reach us
                directly using the confirmed Bhosari, Pune workshop details
                below.
              </p>

              <address className="mt-8 space-y-6 not-italic">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-engineering-red"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-dark-body">
                      Workshop Address
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-dark-heading sm:text-base">
                      {COMPANY.address.full}
                    </p>
                    <a
                      href={COMPANY.address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-engineering-red hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-1 h-5 w-5 shrink-0 text-engineering-red"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-dark-body">
                      Phone
                    </h3>
                    <div className="mt-1 flex flex-col gap-1">
                      {COMPANY.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="text-base font-semibold text-dark-heading hover:text-engineering-red hover:underline"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="mt-1 h-5 w-5 shrink-0 text-engineering-red"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-dark-body">
                      Email
                    </h3>
                    <a
                      href={COMPANY.email.href}
                      className="mt-1 block break-all text-base font-semibold text-dark-heading hover:text-engineering-red hover:underline"
                    >
                      {COMPANY.email.address}
                    </a>
                  </div>
                </div>
              </address>
            </div>

            <div className="border-t border-border-light pt-6">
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

          {/* Right column — Accessible Enquiry Form */}
          <div className="rounded-[4px] border border-border-light bg-metallic-grey p-6 shadow-[0_8px_24px_rgba(16,38,61,0.05)] sm:p-8 lg:col-span-7 lg:p-10">
            <h3 className="font-display text-2xl font-bold uppercase tracking-[0.03em] text-dark-heading sm:text-3xl">
              Send Your Requirements
            </h3>
            <p className="mt-1 mb-6 text-sm text-dark-body">
              Frontend validation only — backend integration is not enabled yet.
            </p>
            <QuoteRequestForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
