import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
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
        description="Reach ALFA Engineering directly using the verified phone numbers, email, or Bhosari, Pune workshop address below. The enquiry form is a frontend-only accessible preview."
      />

      <Section surface="elevated">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Verified Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <Panel accent corners className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                    Workshop Details
                  </h2>
                  <p className="mt-1 text-sm text-metallic-silver">
                    Verified contact information
                  </p>
                </div>

                <address className="space-y-5 text-sm not-italic">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-industrial-red"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-metallic-silver">
                        Address
                      </p>
                      <p className="mt-1 leading-relaxed text-white">
                        {COMPANY.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-industrial-red"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-metallic-silver">
                        Phone
                      </p>
                      <div className="mt-1 flex flex-col gap-1">
                        {COMPANY.phones.map((phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            className="text-base font-medium text-white hover:underline"
                          >
                            {phone.display}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-industrial-red"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-metallic-silver">
                        Email
                      </p>
                      <a
                        href={COMPANY.email.href}
                        className="mt-1 block break-all text-base font-medium text-white hover:underline"
                      >
                        {COMPANY.email.address}
                      </a>
                    </div>
                  </div>
                </address>

                <div className="border-t border-metallic-silver/15 pt-5">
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
                  <p className="mt-2 text-center text-xs text-metallic-silver">
                    Opens WhatsApp Web/App (no Business API integrated yet).
                  </p>
                </div>
              </Panel>
            </div>

            {/* Accessible Frontend-Only Enquiry Form */}
            <div className="lg:col-span-7">
              <Panel corners className="p-6 sm:p-8">
                <ContactEnquiryForm />
              </Panel>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
