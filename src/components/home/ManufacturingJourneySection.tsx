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
    if (prefersReducedMotion || !sectionRef.current || !stepsContainerRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const totalSteps = MANUFACTURING_JOURNEY.length;

      // Single continuous ScrollTrigger driving the 3D scene via mutable ref
      // (zero React re-renders per scroll frame, page scrolling never trapped)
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

      // Restrained reveal animation on each stage copy block
      const steps =
        stepsContainerRef.current?.querySelectorAll<HTMLElement>(
          "[data-journey-step]",
        );
      steps?.forEach((step) => {
        gsap.fromTo(
          step.querySelectorAll("[data-journey-reveal]"),
          { y: 18, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: step,
              start: "top 78%",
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
      className="relative border-b border-metallic-silver/15 bg-navy-elevated py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Sticky left rail — interactive 3D manufacturing sequence */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-metallic-silver">
                <span
                  className="inline-block h-[2px] w-8 bg-industrial-red"
                  aria-hidden="true"
                />
                <span>3D Manufacturing Journey</span>
              </p>

              <h2 className="font-display text-3xl font-bold uppercase leading-[0.96] tracking-[0.02em] text-white sm:text-4xl lg:text-5xl">
                From Steel Block to Finished Tooling
              </h2>

              {/* Progress Rail */}
              <div className="mt-6 mb-5">
                <div className="flex items-center justify-between text-xs font-mono text-metallic-silver">
                  <span>
                    Stage {activeStep.number} / 0{MANUFACTURING_JOURNEY.length}
                  </span>
                  <span className="text-white">{activeStep.title}</span>
                </div>
                <div className="mt-2 h-[2px] w-full bg-metallic-silver/20">
                  <div
                    className="h-full bg-industrial-red transition-all duration-300"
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
              className="divide-y divide-metallic-silver/15 border-y border-metallic-silver/15"
            >
              {MANUFACTURING_JOURNEY.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <li
                    key={step.number}
                    data-journey-step
                    className="group py-10 sm:py-14 lg:py-20"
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
                            ? "text-white"
                            : "text-metallic-silver/35 group-hover:text-metallic-silver/70",
                        )}
                      >
                        {step.number}
                      </span>

                      <div data-journey-reveal className="sm:col-span-9">
                        <div className="flex items-center gap-3">
                          <h3
                            className={cn(
                              "font-display text-2xl font-bold uppercase tracking-[0.04em] transition-colors duration-200 sm:text-3xl",
                              isActive
                                ? "text-white"
                                : "text-white/80 group-hover:text-white",
                            )}
                          >
                            {step.title}
                          </h3>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="inline-block h-[2px] w-7 bg-industrial-red"
                            />
                          ) : null}
                        </div>

                        <p className="mt-3 max-w-lg text-sm leading-relaxed text-metallic-silver sm:text-base">
                          {step.description}
                        </p>

                        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-metallic-silver/75">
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
