import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { FOOTER_COMPANY_LINKS } from "@/config/navigation";
import { SERVICE_DETAILS } from "@/config/services";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-carbon-black text-light-text">
      <div className="h-1 w-full bg-industrial-yellow" aria-hidden="true" />
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label={`${COMPANY.name} — Home`}
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="0" y="0" width="36" height="36" rx="18" fill="#202327" />
                <path
                  d="M18 8.5L26.5 26.5H22.6L20.8 22.5H15.2L13.4 26.5H9.5L18 8.5ZM19.5 19.3L18 15.8L16.5 19.3H19.5Z"
                  fill="#FFFFFF"
                />
                <circle cx="26.5" cy="10.5" r="2.75" fill="#F4C430" />
              </svg>
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-[-0.02em] text-pure-white">
                  ALFA
                </span>
                <span className="text-[11px] font-medium tracking-[0.08em] text-light-text">
                  Engineering
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-light-text">
              {COMPANY.tagline} — serving manufacturing requirements from{" "}
              {COMPANY.locationShort}.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-pure-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_DETAILS.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-industrial-yellow"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-pure-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-industrial-yellow"
                >
                  Home
                </Link>
              </li>
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-industrial-yellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-pure-white">
              Contact
            </h2>
            <address className="mt-4 space-y-3.5 text-sm not-italic">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-industrial-yellow"
                  aria-hidden="true"
                />
                <span>{COMPANY.address.full}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-industrial-yellow"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="text-pure-white transition-colors hover:text-industrial-yellow"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-industrial-yellow"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.email.href}
                  className="break-all text-pure-white transition-colors hover:text-industrial-yellow"
                >
                  {COMPANY.email.address}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-pure-white/12 pt-6 text-xs text-light-text sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.address.line2}</p>
        </div>
      </Container>
    </footer>
  );
}
