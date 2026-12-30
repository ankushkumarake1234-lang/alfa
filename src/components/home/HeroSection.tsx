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
          { y: 16 },
          {
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform",
          },
        );
      }

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 9,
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
      className="relative flex min-h-[min(92svh,820px)] items-end overflow-hidden bg-carbon-black pt-24 lg:items-center"
    >
      {/* Brightened realistic CNC machining visual */}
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
          className="object-cover object-[74%_center] brightness-[1.12] contrast-[1.04] lg:object-[78%_center]"
        />
      </div>

      {/* Directional gradient keeps machinery bright and crisp on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-carbon-black/92 via-carbon-black/68 to-carbon-black/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-carbon-black/75 to-transparent"
      />

      {/* Foreground Content — crisp Sora heading with yellow "Precision" highlight */}
      <Container className="relative z-10 py-14 sm:py-20 lg:py-22">
        <div ref={contentRef} className="max-w-2xl">
          <p
            data-hero-reveal
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-pure-white/20 bg-carbon-black/55 px-4 py-1.5 text-xs font-medium text-pure-white backdrop-blur-xs"
          >
            <span
              className="h-2 w-2 rounded-full bg-industrial-yellow"
              aria-hidden="true"
            />
            <span>{COMPANY.locationShort}</span>
          </p>

          <h1
            data-hero-reveal
            className="font-display text-[clamp(2.35rem,5vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.03em] text-pure-white break-words"
          >
            Engineered for{" "}
            <span className="text-industrial-yellow">Precision</span>.
            <br />
            Built for Performance.
          </h1>

          <p
            data-hero-reveal
            className="mt-6 max-w-xl text-base leading-relaxed text-light-text sm:text-[1.0625rem]"
          >
            {COMPANY.name} delivers press tools, plastic moulds, jigs &amp;
            fixtures, standard die sets, mould bases, jig boring, precision tool
            room work, and CNC wire cut jobs.
          </p>

          <div
            data-hero-reveal
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Button href="#services" variant="primary" size="lg">
              <span>Explore Capabilities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="#quote-form" variant="outline" size="lg">
              <span>Request a Quote</span>
            </Button>
          </div>
        </div>
      </Container>

      {/* Restrained bottom cue */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-pure-white/10 bg-carbon-black/50 backdrop-blur-[2px]">
        <Container className="flex h-11 items-center justify-between text-xs text-light-text">
          <span className="truncate">
            Bhosari, Pune – 411026
            <span className="hidden sm:inline">
              {" "}
              · Representative machining visual
            </span>
          </span>
          <a
            href="#about-intro"
            className="inline-flex shrink-0 items-center gap-1.5 font-medium text-pure-white transition-colors hover:text-industrial-yellow"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Container>
      </div>
    </section>
  );
}
