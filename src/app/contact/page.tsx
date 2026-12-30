import { Suspense } from "react";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { buildPageMetadata } from "@/config/seo";
import { PageIntro } from "@/components/layout/PageIntro";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

export const metadata = buildPageMetadata({
  title: "Contact",
  description: `Contact ${COMPANY.name} in ${COMPANY.locationShort}. Phone: +91 9325479845, +91 9631938660. Email: ${COMPANY.email.address}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageIntro
        breadcrumbLabel="Contact"
        eyebrow="Get in Touch"
        title={`Contact ${COMPANY.name}`}
        description="Reach ALFA Engineering directly via phone, email, WhatsApp, or visit our Bhosari, Pune workshop. Selecting Request a Quote on any service page pre-fills the form below."
      />

      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Panel accent className="space-y-6 rounded-[24px] bg-off-white p-7">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-primary-text">
                    Workshop details
                  </h2>
                  <p className="mt-1 text-sm text-secondary-text">
                    Confirmed contact information
                  </p>
                </div>

                <address className="space-y-5 text-sm not-italic">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-industrial-yellow text-carbon-black">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-text">
                        Address
                      </p>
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
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-text">
                        Phone
                      </p>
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
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-secondary-text">
                        Email
                      </p>
                      <a
                        href={COMPANY.email.href}
                        className="mt-1 block break-all text-base font-semibold text-primary-text hover:underline"
                      >
                        {COMPANY.email.address}
                      </a>
                    </div>
                  </div>
                </address>

                <div className="border-t border-border-neutral pt-5">
                  <Button
                    href={COMPANY.whatsapp.url}
                    variant="secondary"
                    size="md"
                    className="w-full"
                    external
                  >
                    <MessageCircle className="h-4 w-4 text-industrial-yellow" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </Button>
                  <p className="mt-2 text-center text-xs text-secondary-text">
                    Opens WhatsApp Web/App (frontend link only).
                  </p>
                </div>
              </Panel>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[24px] border border-border-neutral bg-off-white p-6 shadow-[0_8px_24px_rgba(21,23,25,0.04)] sm:p-8 lg:p-10">
                <Suspense
                  fallback={
                    <p className="py-12 text-center text-sm text-secondary-text">
                      Loading enquiry form…
                    </p>
                  }
                >
                  <ContactEnquiryForm />
                </Suspense>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
