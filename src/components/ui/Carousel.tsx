"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Children, useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type CarouselProps = {
  /** Accessible name, e.g. "Our services" */
  label: string;
  children: ReactNode;
  /** Width of each slide, relative to the track's content box */
  slideClassName?: string;
  gapClassName?: string;
  tone?: "light" | "dark";
  /** Make the track itself a tab stop (needed when slides contain no focusable elements) */
  focusableTrack?: boolean;
  className?: string;
  /** Extra classes for the scroll track, e.g. "[--gutter:0px]" to keep slides inside a card */
  trackClassName?: string;
  /** Classes for the controls row (defaults to page-gutter alignment) */
  controlsClassName?: string;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Native CSS scroll-snap carousel with lightweight controls.
 * Touch users swipe; keyboard and pointer users get previous/next buttons;
 * screen readers get slide grouping and a polite position announcement.
 */
export function Carousel({
  label,
  children,
  slideClassName = "basis-[84%]",
  gapClassName = "gap-3",
  tone = "light",
  focusableTrack = false,
  className = "",
  trackClassName = "",
  controlsClassName = "container-x mt-5",
}: CarouselProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: count <= 1 });
  const [announcement, setAnnouncement] = useState("");

  const slideEls = useCallback(
    () => Array.from(trackRef.current?.querySelectorAll<HTMLElement>(":scope > [data-slide]") ?? []),
    [],
  );

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const x = track.scrollLeft;
    const atStart = x <= 2;
    const atEnd = x + track.clientWidth >= track.scrollWidth - 2;
    let nearest = 0;
    let best = Infinity;
    slideEls().forEach((el, i) => {
      const d = Math.abs(el.offsetLeft - pad - x);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });
    setActive(atEnd && !atStart ? count - 1 : nearest);
    setEdges((prev) => (prev.start === atStart && prev.end === atEnd ? prev : { start: atStart, end: atEnd }));
  }, [count, slideEls]);

  const onScroll = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(measure);
  }, [measure]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // ResizeObserver fires once on observe, which also performs the initial measurement.
    const ro = new ResizeObserver(() => measure());
    ro.observe(track);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [measure]);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const target = slideEls()[index];
      if (!track || !target) return;
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      track.scrollTo({ left: target.offsetLeft - pad, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      setAnnouncement(`Showing ${index + 1} of ${count}`);
    },
    [count, slideEls],
  );

  const prev = () => goTo(Math.max(0, active - 1));
  const next = () => goTo(Math.min(count - 1, active + 1));

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const scrollable = !(edges.start && edges.end) && count > 1;
  const dark = tone === "dark";
  const btn = `inline-flex size-12 items-center justify-center rounded-full border-[1.5px] transition-colors duration-200 disabled:cursor-not-allowed ${
    dark
      ? "border-white/70 text-white hover:bg-white/12 disabled:border-white/25 disabled:text-white/35"
      : "border-brand-700 text-brand-700 hover:bg-brand-100 disabled:border-gray-200 disabled:text-gray-400"
  }`;

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={className}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        onKeyDown={focusableTrack ? onKeyDown : undefined}
        tabIndex={focusableTrack ? 0 : undefined}
        role={focusableTrack ? "group" : undefined}
        aria-label={focusableTrack ? `${label}, use arrow keys to scroll` : undefined}
        className={`snap-track relative ${gapClassName} pb-1 [--ring:currentColor] ${trackClassName}`}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            data-slide=""
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className={`flex shrink-0 grow-0 snap-start ${slideClassName}`}
          >
            {slide}
          </div>
        ))}
      </div>

      {scrollable ? (
        <div className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-3 ${controlsClassName}`}>
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className={`min-w-[3.25rem] type-caption tabular-nums ${dark ? "text-white/85" : "text-muted"}`}>
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <span className="flex gap-1.5">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 rounded-full transition-[width,background-color] duration-300 ${
                    i === active ? `w-6 ${dark ? "bg-white" : "bg-brand-700"}` : `w-2.5 ${dark ? "bg-white/35" : "bg-brand-300"}`
                  }`}
                />
              ))}
            </span>
          </div>
          <div className="flex gap-2.5">
            <button type="button" className={btn} onClick={prev} disabled={edges.start} aria-label={`Previous — ${label}`}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" className={btn} onClick={next} disabled={edges.end} aria-label={`Next — ${label}`}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}
