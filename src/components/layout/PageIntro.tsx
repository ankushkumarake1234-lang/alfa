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
    <section className="relative border-b border-metallic-silver/15 bg-hero-lighting bg-machined-grid py-14 sm:py-20">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-metallic-silver">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              {parentBreadcrumb ? (
                <>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5 text-metallic-silver/60" />
                  </li>
                  <li>
                    <Link
                      href={parentBreadcrumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {parentBreadcrumb.label}
                    </Link>
                  </li>
                </>
              ) : null}
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-metallic-silver/60" />
              </li>
              <li aria-current="page" className="text-white">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          {statusLabel ? <Badge variant="metallic">{statusLabel}</Badge> : null}
        </div>

        <div className="mt-8 max-w-3xl">
          <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-metallic-silver">
            <span
              className="inline-block h-[2px] w-7 bg-industrial-red"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </p>
          <h1 className="font-display text-4xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-metallic-silver sm:text-lg">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
