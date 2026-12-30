"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { COMPANY } from "@/config/company";
import { PRIMARY_NAV } from "@/config/navigation";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const drawerId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeDrawer = useCallback(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !dialog.open || !scroller) return;
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const openDrawer = useCallback(async () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    if (
      typeof CSS !== "undefined" &&
      !CSS.supports("scroll-initial-target", "nearest")
    ) {
      scroller.scrollTo({ left: 0, behavior: "instant" });
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
    }

    scroller.scrollTo({ left: scroller.scrollWidth, behavior: "auto" });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const handleScrollFallback = () => {
      if (
        typeof CSS !== "undefined" &&
        CSS.supports("animation-timeline: scroll()")
      ) {
        return;
      }
      const width = sheet.offsetWidth || 1;
      const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / width));
      dialog.style.setProperty("--drawer-backdrop", String(ratio));
    };

    scroller.addEventListener("scroll", handleScrollFallback, { passive: true });

    const visibleThreshold = 1 / Math.max(window.innerWidth, 1);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 0.99] },
    );

    observer.observe(sheet);

    const onDialogClose = () => {
      setDrawerOpen(false);
      openBtnRef.current?.focus();
    };

    dialog.addEventListener("close", onDialogClose);

    return () => {
      scroller.removeEventListener("scroll", handleScrollFallback);
      observer.disconnect();
      dialog.removeEventListener("close", onDialogClose);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Floating Pill Industrial Yellow Navigation Bar */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 px-3 sm:top-5 sm:px-6 lg:px-8">
        <header
          className={cn(
            "pointer-events-auto mx-auto flex h-15 w-full max-w-7xl items-center justify-between gap-2 rounded-full bg-industrial-yellow px-3.5 text-carbon-black transition-shadow duration-200 sm:h-16 sm:px-5 lg:px-4 xl:px-6",
            scrolled
              ? "shadow-[0_14px_34px_rgba(21,23,25,0.28)] ring-1 ring-carbon-black/10"
              : "shadow-[0_10px_26px_rgba(21,23,25,0.2)]",
          )}
        >
          {/* Preserved geometric ALFA logo identity */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-full py-1 pr-2"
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
              <rect x="0" y="0" width="36" height="36" rx="18" fill="#151719" />
              <path
                d="M18 8.5L26.5 26.5H22.6L20.8 22.5H15.2L13.4 26.5H9.5L18 8.5ZM19.5 19.3L18 15.8L16.5 19.3H19.5Z"
                fill="#FFFFFF"
              />
              <circle cx="26.5" cy="10.5" r="2.75" fill="#F4C430" />
            </svg>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-[-0.02em] text-carbon-black sm:text-lg">
                ALFA
              </span>
              <span className="text-[10px] font-semibold tracking-[0.08em] text-carbon-black/80">
                Engineering
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-10 items-center rounded-full px-3 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 xl:px-3.5 xl:text-[14.5px]",
                        active
                          ? "bg-carbon-black text-pure-white shadow-xs"
                          : "text-carbon-black hover:bg-carbon-black/10",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact"
              className="ml-2 inline-flex min-h-10.5 shrink-0 items-center gap-1.5 rounded-full bg-carbon-black px-4.5 text-[13.5px] font-semibold text-industrial-yellow whitespace-nowrap shadow-xs transition-colors duration-150 hover:bg-deep-charcoal xl:ml-3 xl:px-5 xl:text-[14px]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enquire</span>
            </Link>
          </nav>

          {/* Mobile Menu Pill Button */}
          <button
            ref={openBtnRef}
            type="button"
            onClick={openDrawer}
            aria-controls={drawerId}
            aria-expanded={drawerOpen}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-carbon-black px-4 text-sm font-semibold text-industrial-yellow transition-colors hover:bg-deep-charcoal lg:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </header>
      </div>

      {/* Accessible Native Mobile Drawer */}
      <dialog
        ref={dialogRef}
        id={drawerId}
        aria-label="Mobile navigation"
        className="nav-drawer lg:hidden"
        onClick={(event) => {
          if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
            closeDrawer();
          }
        }}
        onCancel={(event) => {
          if (event.cancelable) {
            event.preventDefault();
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <div className="nav-drawer-spacer" aria-hidden="true" />
          <div ref={sheetRef} className="nav-drawer-sheet">
            <div className="flex h-20 items-center justify-between border-b border-pure-white/10 px-6">
              <span className="font-display text-lg font-bold tracking-[-0.01em] text-pure-white">
                {COMPANY.name}
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pure-white/25 text-pure-white transition-colors hover:border-industrial-yellow hover:bg-industrial-yellow hover:text-carbon-black"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="px-5 py-6">
              <ul className="space-y-1.5">
                {PRIMARY_NAV.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center justify-between rounded-full px-5 font-display text-lg font-semibold transition-colors",
                          active
                            ? "bg-industrial-yellow text-carbon-black"
                            : "text-light-text hover:bg-pure-white/10 hover:text-pure-white",
                        )}
                      >
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-4 border-t border-pure-white/10">
                <Link
                  href="/contact"
                  onClick={closeDrawer}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-industrial-yellow px-5 text-sm font-semibold text-carbon-black transition-colors hover:bg-industrial-yellow-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire Now</span>
                </Link>
              </div>
            </nav>

            <div className="space-y-2.5 border-t border-pure-white/10 bg-deep-charcoal px-6 py-5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-industrial-yellow">
                Direct Contact
              </p>
              <div className="flex flex-col gap-1">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="font-medium text-pure-white hover:underline"
                  >
                    {phone.display}
                  </a>
                ))}
                <a
                  href={COMPANY.email.href}
                  className="break-all text-light-text hover:text-pure-white hover:underline"
                >
                  {COMPANY.email.address}
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
