"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MANUFACTURING_JOURNEY } from "@/config/homepage";
import { Container } from "@/components/ui/Container";
import { ManufacturingJourney3D } from "@/components/three/ManufacturingJourney3D";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

export function ManufacturingJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepsContainerRef = useRef<HTMLOListElement>(null);
  const scrollProgressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const lastIndexRef = useRef(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !sectionRef.current ||
      !stepsContainerRef.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const totalSteps = MANUFACTURING_JOURNEY.length;

      ScrollTrigger.create({
        trigger: stepsContainerRef.current,
        start: "top 65%",
        end: "bottom 45%",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const idx = Math.min(
            totalSteps - 1,
            Math.max(0, Math.floor(self.progress * totalSteps)),
          );
          if (idx !== lastIndexRef.current) {
            lastIndexRef.current = idx;
            setActiveIndex(idx);
          }
        },
      });

      const steps =
        stepsContainerRef.current?.querySelectorAll<HTMLElement>(
          "[data-journey-step]",
        );
      steps?.forEach((step) => {
        gsap.fromTo(
          step.querySelectorAll("[data-journey-reveal]"),
          { y: 16, opacity: 0.65 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: step,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleSelectStage = (index: number) => {
    const targetProgress =
      MANUFACTURING_JOURNEY.length > 1
        ? index / (MANUFACTURING_JOURNEY.length - 1)
        : 0;
    scrollProgressRef.current = targetProgress;
    lastIndexRef.current = index;
    setActiveIndex(index);
  };

  const activeStep =
    MANUFACTURING_JOURNEY[activeIndex] ?? MANUFACTURING_JOURNEY[0]!;
  const progressPercent =
    ((activeIndex + 1) / MANUFACTURING_JOURNEY.length) * 100;

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative border-b border-border-dark bg-deep-charcoal py-20 text-light-text sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-28">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-industrial-yellow">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
                  aria-hidden="true"
                />
                <span>3D Manufacturing Journey</span>
              </p>

              <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-pure-white">
                From steel block to finished tooling
              </h2>

              <div className="mt-6 mb-5">
                <div className="flex items-center justify-between text-xs font-medium text-light-text">
                  <span>
                    Stage {activeStep.number} of 0{MANUFACTURING_JOURNEY.length}
                  </span>
                  <span className="text-industrial-yellow">
                    {activeStep.title}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-pure-white/15">
                  <div
                    className="h-full rounded-full bg-industrial-yellow transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <ManufacturingJourney3D
                scrollProgressRef={scrollProgressRef}
                activeStageIndex={activeIndex}
                stageNumber={activeStep.number}
                stageTitle={activeStep.title}
                reducedMotion={prefersReducedMotion}
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-8">
            <ol
              ref={stepsContainerRef}
              className="space-y-4"
            >
              {MANUFACTURING_JOURNEY.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <li key={step.number} data-journey-step>
                    <button
                      type="button"
                      onClick={() => handleSelectStage(index)}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "grid w-full cursor-pointer grid-cols-1 gap-4 rounded-[20px] border p-6 text-left transition-all duration-200 sm:grid-cols-12 sm:items-start sm:gap-5 sm:p-8",
                        isActive
                          ? "border-industrial-yellow/60 bg-carbon-black shadow-[0_12px_28px_rgba(0,0,0,0.28)]"
                          : "border-pure-white/12 bg-carbon-black/40 hover:border-pure-white/25 hover:bg-carbon-black/70",
                      )}
                    >
                      <span
                        data-journey-reveal
                        className={cn(
                          "inline-flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-bold sm:col-span-2",
                          isActive
                            ? "bg-industrial-yellow text-carbon-black"
                            : "bg-pure-white/12 text-pure-white",
                        )}
                      >
                        {step.number}
                      </span>

                      <div data-journey-reveal className="sm:col-span-10">
                        <h3
                          className={cn(
                            "font-display text-xl font-bold tracking-[-0.015em] sm:text-2xl",
                            isActive ? "text-pure-white" : "text-pure-white/90",
                          )}
                        >
                          {step.title}
                        </h3>

                        <p
                          className={cn(
                            "mt-2.5 text-[15px] leading-relaxed sm:text-base",
                            isActive ? "text-light-text" : "text-light-text/85",
                          )}
                        >
                          {step.description}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
