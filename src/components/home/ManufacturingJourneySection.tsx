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
          { y: 16, opacity: 0.55 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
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
      className="relative border-b border-pure-white/10 bg-midnight-black py-20 text-light-body sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Sticky left rail — interactive 3D manufacturing sequence */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-light-body">
                <span
                  className="inline-block h-[2px] w-8 bg-engineering-red"
                  aria-hidden="true"
                />
                <span>3D Manufacturing Journey</span>
              </p>

              <h2 className="font-display text-3xl font-bold uppercase leading-[0.98] tracking-[0.015em] text-pure-white sm:text-4xl lg:text-[2.75rem]">
                From Steel Block to Finished Tooling
              </h2>

              <div className="mt-6 mb-5">
                <div className="flex items-center justify-between font-mono text-xs text-light-body">
                  <span>
                    Stage {activeStep.number} / 0{MANUFACTURING_JOURNEY.length}
                  </span>
                  <span className="text-pure-white">{activeStep.title}</span>
                </div>
                <div className="mt-2 h-[2px] w-full bg-pure-white/15">
                  <div
                    className="h-full bg-engineering-red transition-all duration-300"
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

          {/* Right column — 5 scroll-synced stages */}
          <div className="lg:col-span-6 lg:pt-8">
            <ol
              ref={stepsContainerRef}
              className="divide-y divide-pure-white/12 border-y border-pure-white/12"
            >
              {MANUFACTURING_JOURNEY.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <li
                    key={step.number}
                    data-journey-step
                    className="group py-10 sm:py-14 lg:py-18"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectStage(index)}
                      aria-current={isActive ? "step" : undefined}
                      className="grid w-full cursor-pointer grid-cols-1 gap-4 text-left sm:grid-cols-12 sm:items-start sm:gap-5"
                    >
                      <span
                        data-journey-reveal
                        className={cn(
                          "font-display text-5xl font-bold leading-none tracking-[0.02em] transition-colors duration-200 sm:col-span-3 sm:text-6xl",
                          isActive
                            ? "text-pure-white"
                            : "text-light-body/35 group-hover:text-light-body/75",
                        )}
                      >
                        {step.number}
                      </span>

                      <div data-journey-reveal className="sm:col-span-9">
                        <div className="flex items-center gap-3">
                          <h3
                            className={cn(
                              "font-display text-2xl font-bold uppercase tracking-[0.03em] transition-colors duration-200 sm:text-3xl",
                              isActive
                                ? "text-pure-white"
                                : "text-pure-white/80 group-hover:text-pure-white",
                            )}
                          >
                            {step.title}
                          </h3>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="inline-block h-[2px] w-7 bg-engineering-red"
                            />
                          ) : null}
                        </div>

                        <p className="mt-3 max-w-lg text-sm leading-relaxed text-light-body sm:text-base">
                          {step.description}
                        </p>

                        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-light-body">
                          {step.stageCue}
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
