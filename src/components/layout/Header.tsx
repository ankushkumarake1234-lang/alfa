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
      setScrolled(window.scrollY > 16);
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
      <header
        className={cn(
          "sticky top-0 z-50 h-[var(--header-height)] w-full border-b transition-colors duration-200",
          scrolled
            ? "border-metallic-silver/20 bg-midnight-navy/95 backdrop-blur-md"
            : "border-metallic-silver/12 bg-midnight-navy/90 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 py-1"
            aria-label={`${COMPANY.name} — Home`}
          >
            <span
              aria-hidden="true"
              className="relative flex h-9 w-9 items-center justify-center border border-metallic-silver/40 bg-deep-blue/60"
            >
              <span className="font-display text-lg font-bold tracking-wider text-white">
                A
              </span>
              <span className="absolute right-0 bottom-0 h-2 w-2 bg-industrial-red" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold uppercase tracking-[0.12em] text-white sm:text-2xl">
                ALFA
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-metallic-silver">
                Engineering
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            <ul className="flex items-center gap-1">
              {PRIMARY_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex min-h-11 items-center px-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-150",
                        active
                          ? "text-white"
                          : "text-metallic-silver hover:text-white",
                      )}
                    >
                      {item.label}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="nav-active-indicator absolute inset-x-3.5 bottom-1.5 h-[2px] bg-industrial-red"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact"
              className="ml-4 inline-flex min-h-10 items-center gap-2 rounded-[2px] border border-industrial-red bg-industrial-red px-4 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-150 hover:border-red-hover hover:bg-red-hover"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enquire</span>
            </Link>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            ref={openBtnRef}
            type="button"
            onClick={openDrawer}
            aria-controls={drawerId}
            aria-expanded={drawerOpen}
            className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-metallic-silver/35 bg-navy-elevated px-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-white lg:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer (<dialog> with native scroll snap) */}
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
            <div className="flex h-[var(--header-height)] items-center justify-between border-b border-metallic-silver/15 px-5">
              <span className="font-display text-xl font-bold uppercase tracking-[0.12em] text-white">
                {COMPANY.name}
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-metallic-silver/30 text-white transition-colors hover:border-industrial-red hover:bg-industrial-red/15"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="px-5 py-6">
              <ul className="divide-y divide-metallic-silver/12">
                {PRIMARY_NAV.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeDrawer}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-13 items-center justify-between py-2 font-display text-2xl font-semibold uppercase tracking-[0.06em] transition-colors",
                          active
                            ? "text-white"
                            : "text-metallic-silver hover:text-white",
                        )}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="nav-active-indicator h-2 w-6 bg-industrial-red"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-metallic-silver/15 bg-navy-elevated px-5 py-5 text-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-metallic-silver">
                Direct Contact
              </p>
              <div className="flex flex-col gap-1.5">
                {COMPANY.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="font-medium text-white hover:underline"
                  >
                    {phone.display}
                  </a>
                ))}
                <a
                  href={COMPANY.email.href}
                  className="text-metallic-silver hover:text-white hover:underline break-all"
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
