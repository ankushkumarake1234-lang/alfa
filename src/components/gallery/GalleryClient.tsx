"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_MEDIA_ITEMS,
  type GalleryCategory,
} from "@/config/internal-pages";
import { cn } from "@/lib/cn";

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_MEDIA_ITEMS
      : GALLERY_MEDIA_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const openLightbox = (index: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setSelectedIndex(index);
  };

  const closeLightbox = useCallback(() => {
    dialogRef.current?.close();
    setSelectedIndex(null);
    triggerRef.current?.focus();
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  return (
    <div className="space-y-10">
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="flex flex-wrap items-center gap-2 border-b border-border-neutral pb-6"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
          const count =
            category === "All"
              ? GALLERY_MEDIA_ITEMS.length
              : GALLERY_MEDIA_ITEMS.filter((i) => i.category === category).length;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setActiveCategory(category);
                setSelectedIndex(null);
              }}
              className={cn(
                "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors",
                isActive
                  ? "border-carbon-black bg-carbon-black text-industrial-yellow shadow-xs"
                  : "border-border-neutral bg-pure-white text-primary-text hover:border-carbon-black",
              )}
            >
              <span>{category}</span>
              <span
                className={cn(
                  "text-xs",
                  isActive ? "text-pure-white/85" : "text-secondary-text",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => (
          <figure
            key={item.id}
            className="group overflow-hidden rounded-[20px] border border-border-neutral bg-pure-white shadow-[0_6px_20px_rgba(21,23,25,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(21,23,25,0.1)]"
          >
            <button
              type="button"
              onClick={(e) => openLightbox(index, e.currentTarget)}
              aria-label={`View full screen: ${item.title}`}
              className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-deep-charcoal text-left"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-carbon-black/70 via-transparent to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-carbon-black/80 text-pure-white transition-colors group-hover:bg-industrial-yellow group-hover:text-carbon-black"
              >
                <Maximize2 className="h-4 w-4" />
              </span>
              <span className="absolute bottom-3.5 left-4 rounded-full bg-carbon-black/75 px-3 py-1 text-[11px] font-medium text-pure-white">
                {item.category}
              </span>
            </button>

            <figcaption className="space-y-1 p-5">
              <p className="font-display text-lg font-semibold text-primary-text">
                {item.title}
              </p>
              <p className="text-xs leading-relaxed text-secondary-text">
                Representative visual — not verified company photo
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={activeItem ? `Image viewer: ${activeItem.title}` : "Image viewer"}
        onCancel={(event) => {
          event.preventDefault();
          closeLightbox();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeLightbox();
          }
        }}
        className="m-auto w-full max-w-6xl overflow-hidden rounded-[24px] border border-pure-white/15 bg-carbon-black p-0 text-pure-white backdrop:bg-black/85 backdrop:backdrop-blur-xs"
      >
        {activeItem ? (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-pure-white/12 px-6 py-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-industrial-yellow">
                  {activeItem.category} · {(selectedIndex ?? 0) + 1} /{" "}
                  {filteredItems.length}
                </p>
                <h2 className="truncate font-display text-xl font-bold text-pure-white sm:text-2xl">
                  {activeItem.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close full-screen viewer"
                autoFocus
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-pure-white/25 text-pure-white transition-colors hover:border-industrial-yellow hover:bg-industrial-yellow hover:text-carbon-black"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] max-h-[68svh] w-full bg-[#0d0f11]">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />

              {filteredItems.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-4 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-pure-white/30 bg-carbon-black/85 text-pure-white transition-colors hover:bg-industrial-yellow hover:text-carbon-black"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute top-1/2 right-4 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-pure-white/30 bg-carbon-black/85 text-pure-white transition-colors hover:bg-industrial-yellow hover:text-carbon-black"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="border-t border-pure-white/12 px-6 py-4 text-sm text-light-text">
              {activeItem.caption}
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
