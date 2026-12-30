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
    <section className="relative border-b border-pure-white/10 bg-deep-steel bg-machined-grid py-14 sm:py-20">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-light-body">
              <li>
                <Link href="/" className="transition-colors hover:text-pure-white">
                  Home
                </Link>
              </li>
              {parentBreadcrumb ? (
                <>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5 text-light-body/70" />
                  </li>
                  <li>
                    <Link
                      href={parentBreadcrumb.href}
                      className="transition-colors hover:text-pure-white"
                    >
                      {parentBreadcrumb.label}
                    </Link>
                  </li>
                </>
              ) : null}
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-light-body/70" />
              </li>
              <li aria-current="page" className="text-pure-white">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          {statusLabel ? <Badge variant="metallic">{statusLabel}</Badge> : null}
        </div>

        <div className="mt-7 max-w-3xl">
          <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-light-body">
            <span
              className="inline-block h-[2px] w-7 bg-engineering-red"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </p>
          <h1 className="font-display text-[clamp(2.4rem,4.8vw,3.8rem)] font-bold uppercase leading-[0.98] tracking-[0.015em] text-pure-white">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-light-body sm:text-lg">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
