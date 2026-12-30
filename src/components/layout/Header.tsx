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
      setScrolled(window.scrollY > 12);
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
          "sticky top-0 z-50 h-[var(--header-height)] w-full border-b bg-industrial-navy transition-shadow duration-200",
          scrolled
            ? "border-pure-white/15 shadow-[0_8px_28px_rgba(10,16,28,0.32)]"
            : "border-pure-white/10 shadow-[0_2px_10px_rgba(10,16,28,0.18)]",
        )}
      >
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Brand Logo Mark + Wordmark (clean geometric proportions) */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 py-1"
            aria-label={`${COMPANY.name} — Home`}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="1"
                y="1"
                width="34"
                height="34"
                rx="3"
                fill="#1B3045"
                stroke="#C5CBD3"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path
                d="M18 8L27 27H22.8L20.9 22.8H15.1L13.2 27H9L18 8ZM19.5 19.6L18 16L16.5 19.6H19.5Z"
                fill="#FFFFFF"
              />
              <rect x="25" y="25" width="7" height="7" fill="#D21F2B" />
            </svg>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.45rem] font-bold uppercase tracking-[0.12em] text-pure-white">
                ALFA
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-light-body">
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
                          ? "text-pure-white"
                          : "text-pure-white/85 hover:text-pure-white",
                      )}
                    >
                      {item.label}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="nav-active-indicator absolute inset-x-3.5 bottom-1.5 h-[2px] bg-engineering-red"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact"
              className="ml-4 inline-flex min-h-10 items-center gap-2 rounded-[4px] bg-engineering-red px-4.5 text-xs font-semibold uppercase tracking-[0.1em] text-pure-white shadow-sm transition-colors duration-150 hover:bg-engineering-red-hover"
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
            className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-pure-white/30 bg-deep-steel px-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-pure-white transition-colors hover:border-pure-white lg:hidden"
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
            <div className="flex h-[var(--header-height)] items-center justify-between border-b border-pure-white/15 px-5">
              <span className="font-display text-xl font-bold uppercase tracking-[0.12em] text-pure-white">
                {COMPANY.name}
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-pure-white/30 text-pure-white transition-colors hover:border-engineering-red hover:bg-engineering-red"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="px-5 py-6">
              <ul className="divide-y divide-pure-white/10">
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
                            ? "text-pure-white"
                            : "text-light-body hover:text-pure-white",
                        )}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="nav-active-indicator h-2 w-6 bg-engineering-red"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6">
                <Link
                  href="/contact"
                  onClick={closeDrawer}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[4px] bg-engineering-red px-5 text-xs font-semibold uppercase tracking-[0.12em] text-pure-white transition-colors hover:bg-engineering-red-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire Now</span>
                </Link>
              </div>
            </nav>

            <div className="space-y-3 border-t border-pure-white/15 bg-midnight-black/60 px-5 py-5 text-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-light-body">
                Direct Contact
              </p>
              <div className="flex flex-col gap-1.5">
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
                  className="break-all text-light-body hover:text-pure-white hover:underline"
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
