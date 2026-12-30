import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { FOOTER_COMPANY_LINKS } from "@/config/navigation";
import { SERVICE_DETAILS } from "@/config/services";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-industrial-navy text-light-body">
      <div className="h-[3px] w-full bg-engineering-red" aria-hidden="true" />
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3"
              aria-label={`${COMPANY.name} — Home`}
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="1"
                  y="1"
                  width="34"
                  height="34"
                  rx="3"
                  fill="#1B3045"
                  stroke="#C5CBD3"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
                <path
                  d="M18 8L27 27H22.8L20.9 22.8H15.1L13.2 27H9L18 8ZM19.5 19.6L18 16L16.5 19.6H19.5Z"
                  fill="#FFFFFF"
                />
                <rect x="25" y="25" width="7" height="7" fill="#D21F2B" />
              </svg>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-bold uppercase tracking-[0.12em] text-pure-white">
                  ALFA
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-light-body">
                  Engineering
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-light-body">
              {COMPANY.tagline} — serving manufacturing requirements from{" "}
              {COMPANY.locationShort}.
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-pure-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICE_DETAILS.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-pure-white hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-pure-white">
              Company
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-pure-white hover:underline"
                >
                  Home
                </Link>
              </li>
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-pure-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-pure-white">
              Contact
            </h2>
            <address className="mt-4 space-y-3.5 text-sm not-italic">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-engineering-red"
                  aria-hidden="true"
                />
                <span>{COMPANY.address.full}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-engineering-red"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  {COMPANY.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="text-pure-white transition-colors hover:underline"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-engineering-red"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.email.href}
                  className="break-all text-pure-white transition-colors hover:underline"
                >
                  {COMPANY.email.address}
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-pure-white/15 pt-6 text-xs text-light-body sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.address.line2}</p>
        </div>
      </Container>
    </footer>
  );
}
