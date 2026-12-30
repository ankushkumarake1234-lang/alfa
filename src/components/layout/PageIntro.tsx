import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export interface PageIntroProps {
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; href: string };
  eyebrow: string;
  title: string;
  description: string;
  statusLabel?: string;
}

export function PageIntro({
  breadcrumbLabel,
  parentBreadcrumb,
  eyebrow,
  title,
  description,
  statusLabel,
}: PageIntroProps) {
  return (
    <section className="relative bg-carbon-black bg-machined-grid pt-28 pb-16 sm:pt-32 sm:pb-20">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-light-text">
              <li>
                <Link href="/" className="transition-colors hover:text-industrial-yellow">
                  Home
                </Link>
              </li>
              {parentBreadcrumb ? (
                <>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5 text-light-text/60" />
                  </li>
                  <li>
                    <Link
                      href={parentBreadcrumb.href}
                      className="transition-colors hover:text-industrial-yellow"
                    >
                      {parentBreadcrumb.label}
                    </Link>
                  </li>
                </>
              ) : null}
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-light-text/60" />
              </li>
              <li aria-current="page" className="text-pure-white">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          {statusLabel ? <Badge variant="dark">{statusLabel}</Badge> : null}
        </div>

        <div className="mt-7 max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-industrial-yellow">
            <span
              className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </p>
          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.02em] text-pure-white">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-light-text sm:text-[1.0625rem]">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
