import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { FOOTER_COMPANY_LINKS } from "@/config/navigation";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-metallic-silver/18 bg-navy-elevated text-metallic-silver">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label={`${COMPANY.name} — Home`}
            >
              <span
                aria-hidden="true"
                className="relative flex h-9 w-9 items-center justify-center border border-metallic-silver/40 bg-deep-blue/60"
              >
                <span className="font-display text-lg font-bold tracking-wider text-white">
                  A
                </span>
                <span className="absolute right-0 bottom-0 h-2 w-2 bg-industrial-red" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-bold uppercase tracking-[0.12em] text-white">
                  ALFA
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-metallic-silver">
                  Engineering
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-metallic-silver">
              {COMPANY.tagline} — {COMPANY.locationShort}.
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {COMPANY.services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Home
                </Link>
              </li>
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              Contact
            </h2>
            <address className="mt-4 space-y-3.5 text-sm not-italic">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-industrial-red"
                  aria-hidden="true"
                />
                <span>{COMPANY.address.full}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-industrial-red"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="text-white transition-colors hover:underline"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-industrial-red"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.email.href}
                  className="break-all text-white transition-colors hover:underline"
                >
                  {COMPANY.email.address}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-metallic-silver/15 pt-6 text-xs text-metallic-silver sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.address.line2}</p>
        </div>
      </Container>
    </footer>
  );
}
