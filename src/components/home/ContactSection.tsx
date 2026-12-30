import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Container } from "@/components/ui/Container";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative bg-midnight-navy py-16 sm:py-20"
    >
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-metallic-silver/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
              <span
                className="inline-block h-[2px] w-8 bg-industrial-red"
                aria-hidden="true"
              />
              <span>Contact</span>
            </p>
            <h2 className="font-display text-3xl font-bold uppercase tracking-[0.02em] text-white sm:text-4xl">
              Visit or Reach {COMPANY.name}
            </h2>
          </div>

          <a
            href={COMPANY.address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border border-metallic-silver/35 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <address className="grid grid-cols-1 gap-8 not-italic md:grid-cols-3 md:gap-10">
          <div className="flex items-start gap-4">
            <MapPin
              className="mt-1 h-5 w-5 shrink-0 text-industrial-red"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-metallic-silver">
                Workshop Address
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white sm:text-base">
                {COMPANY.address.full}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone
              className="mt-1 h-5 w-5 shrink-0 text-industrial-red"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-metallic-silver">
                Phone
              </h3>
              <div className="mt-2 flex flex-col gap-1">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="text-base font-medium text-white transition-colors hover:underline"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail
              className="mt-1 h-5 w-5 shrink-0 text-industrial-red"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-metallic-silver">
                Email
              </h3>
              <a
                href={COMPANY.email.href}
                className="mt-2 block break-all text-base font-medium text-white transition-colors hover:underline"
              >
                {COMPANY.email.address}
              </a>
            </div>
          </div>
        </address>
      </Container>
    </section>
  );
}
