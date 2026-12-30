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
        eyebrow="Get In Touch"
        title={`Contact ${COMPANY.name}`}
        description="Reach ALFA Engineering directly via phone, email, WhatsApp, or visit our Bhosari, Pune workshop. Selecting Request a Quote on any service page pre-fills the form below."
      />

      <Section surface="white">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Panel accent className="space-y-6 bg-metallic-grey">
                <div>
                  <h2 className="font-display text-2xl font-bold uppercase tracking-[0.03em] text-dark-heading">
                    Workshop Details
                  </h2>
                  <p className="mt-1 text-sm text-dark-body">
                    Confirmed contact information
                  </p>
                </div>

                <address className="space-y-5 text-sm not-italic">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-engineering-red"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-dark-body">
                        Address
                      </p>
                      <p className="mt-1 leading-relaxed text-dark-heading">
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

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-engineering-red"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-dark-body">
                        Phone
                      </p>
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

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-engineering-red"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-dark-body">
                        Email
                      </p>
                      <a
                        href={COMPANY.email.href}
                        className="mt-1 block break-all text-base font-semibold text-dark-heading hover:text-engineering-red hover:underline"
                      >
                        {COMPANY.email.address}
                      </a>
                    </div>
                  </div>
                </address>

                <div className="border-t border-border-light pt-5">
                  <Button
                    href={COMPANY.whatsapp.url}
                    variant="secondary"
                    size="md"
                    className="w-full"
                    external
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </Button>
                  <p className="mt-2 text-center text-xs text-dark-body">
                    Opens WhatsApp Web/App (frontend link only).
                  </p>
                </div>
              </Panel>
            </div>

            <div className="lg:col-span-7">
              <Panel className="bg-metallic-grey p-6 sm:p-8 lg:p-10">
                <Suspense
                  fallback={
                    <p className="py-12 text-center text-sm text-dark-body">
                      Loading enquiry form…
                    </p>
                  }
                >
                  <ContactEnquiryForm />
                </Suspense>
              </Panel>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
