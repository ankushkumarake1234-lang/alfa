"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const revealEls =
        contentRef.current?.querySelectorAll("[data-hero-reveal]");

      if (revealEls && revealEls.length > 0) {
        gsap.fromTo(
          revealEls,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.1,
            clearProps: "transform",
          },
        );
      }

      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.06, yPercent: 0 },
          {
            scale: 1.0,
            duration: 1.8,
            ease: "power2.out",
          },
        );

        gsap.to(bgRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-var(--header-height))] items-end overflow-hidden border-b border-metallic-silver/15 bg-midnight-navy lg:items-center"
    >
      {/* Full-bleed cinematic CNC background */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/images/hero/cnc-hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] lg:object-center"
        />
      </div>

      {/* Precision directional scrim for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-midnight-navy via-midnight-navy/86 to-midnight-navy/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-midnight-navy via-transparent to-midnight-navy/40"
      />

      {/* Foreground Hero Content */}
      <Container className="relative z-10 py-20 sm:py-24 lg:py-28">
        <div ref={contentRef} className="max-w-3xl">
          <p
            data-hero-reveal
            className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-metallic-silver"
          >
            <span
              className="inline-block h-[2px] w-10 bg-industrial-red"
              aria-hidden="true"
            />
            <span>
              {COMPANY.name} · {COMPANY.locationShort}
            </span>
          </p>

          <h1
            data-hero-reveal
            className="font-display text-[clamp(3.1rem,7.2vw,6.25rem)] font-bold uppercase leading-[0.92] tracking-[0.015em] text-white"
          >
            Engineered for Precision.
            <br />
            <span className="text-metallic-silver">Built for Performance.</span>
          </h1>

          <p
            data-hero-reveal
            className="mt-7 max-w-xl text-base leading-relaxed text-metallic-silver sm:text-lg"
          >
            {COMPANY.name} delivers press tools, plastic moulds, jigs &amp;
            fixtures, standard die sets, mould bases, jig boring, precision tool
            room work, and CNC wire cut jobs from Bhosari, Pune.
          </p>

          <div
            data-hero-reveal
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="#services" variant="primary" size="lg">
              <span>Explore Capabilities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#quote" variant="outline" size="lg">
              <span>Request a Quote</span>
            </Button>
          </div>
        </div>
      </Container>

      {/* Quiet bottom datum strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-metallic-silver/15 bg-midnight-navy/55 backdrop-blur-[2px]">
        <Container className="flex h-12 items-center justify-between text-[11px] font-medium uppercase tracking-[0.18em] text-metallic-silver">
          <span className="truncate">
            Bhosari, Pune – 411026
            <span className="hidden sm:inline">
              {" "}
              · Representative machining visual
            </span>
          </span>
          <a
            href="#about-intro"
            className="inline-flex shrink-0 items-center gap-2 text-white transition-colors hover:text-metallic-silver"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Container>
      </div>
    </section>
  );
}
