"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";

export type TestimonialItem = {
  name: string;
  quote: string;
};

const AUTO_INTERVAL_MS = 6000;
const RESUME_AFTER_MS = 9500;
const EXIT_CLEANUP_MS = 210;

function getPerPage() {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/);
  return (
    (parts[0]?.[0] || "") +
    (parts.length > 1 ? parts[parts.length - 1][0] : "")
  );
}

function sliceForPage(items: TestimonialItem[], page: number, perPage: number) {
  if (items.length <= perPage) return { items, offset: 0 };
  const offset = Math.min(page * perPage, items.length - perPage);
  return { items: items.slice(offset, offset + perPage), offset };
}

export function TestimonialsCarousel({
  items,
  title = "Real words. Real change.",
  caption = "Short notes sent to our dietitians after weeks of simple home meals.",
}: {
  items: TestimonialItem[];
  title?: string;
  caption?: string;
}) {
  const [perPage, setPerPage] = useState(3);
  const [page, setPage] = useState(0);
  const [leavingPage, setLeavingPage] = useState<number | null>(null);
  const [transitionId, setTransitionId] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const resumeTimer = useRef<number | null>(null);
  const exitTimer = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const safePage = Math.min(page, totalPages - 1);
  const activeSlice = sliceForPage(items, safePage, perPage);
  const leavingSlice =
    leavingPage !== null && leavingPage !== safePage
      ? sliceForPage(items, Math.min(leavingPage, totalPages - 1), perPage)
      : null;

  function pauseTemporarily() {
    setPaused(true);
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => {
      setPaused(false);
      resumeTimer.current = null;
    }, RESUME_AFTER_MS);
  }

  useEffect(() => {
    return () => {
      if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
    };
  }, []);

  useEffect(() => {
    const syncLayout = () => {
      const next = getPerPage();
      setPerPage((prev) => {
        if (prev !== next) {
          setLeavingPage(null);
          setPage(0);
        }
        return next;
      });
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(motion.matches);
    syncLayout();
    syncMotion();
    window.addEventListener("resize", syncLayout);
    motion.addEventListener("change", syncMotion);

    const el = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (el) {
      observer = new IntersectionObserver(
        ([entry]) => setVisible(entry.isIntersecting),
        { threshold: 0.15 },
      );
      observer.observe(el);
    }
    return () => {
      window.removeEventListener("resize", syncLayout);
      motion.removeEventListener("change", syncMotion);
      observer?.disconnect();
    };
  }, []);

  function commitTransition(target: number) {
    const wrapped = (target + totalPages) % totalPages;
    if (wrapped === safePage) return;
    if (reduced) {
      setLeavingPage(null);
      setPage(wrapped);
      return;
    }
    if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
    setLeavingPage(safePage);
    setTransitionId((id) => id + 1);
    setPage(wrapped);
    exitTimer.current = window.setTimeout(() => {
      setLeavingPage(null);
      exitTimer.current = null;
    }, EXIT_CLEANUP_MS);
  }

  const running = visible && !reduced && !paused && !hover && totalPages > 1;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      commitTransition(safePage + 1);
    }, AUTO_INTERVAL_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safePage, totalPages, running]);

  function prev() {
    pauseTemporarily();
    commitTransition(safePage - 1);
  }

  function next() {
    pauseTemporarily();
    commitTransition(safePage + 1);
  }

  function renderCards(
    slice: { items: TestimonialItem[]; offset: number },
    phase: "enter" | "exit",
  ) {
    return slice.items.map((item, idx) => (
      <figure
        key={`${phase}-${item.name}-${slice.offset + idx}`}
        className="h-tcar-card"
        style={
          phase === "enter"
            ? { animationDelay: `${150 + idx * 50}ms` }
            : { animationDelay: `${idx * 18}ms` }
        }
      >
        <div className="h-tcar-top">
          <svg
            className="h-tcar-mark"
            aria-hidden="true"
            width="28"
            height="22"
            viewBox="0 0 36 28"
            fill="currentColor"
          >
            <path d="M13.6 0C5.4 3.4 0 9.6 0 18.2 0 23.6 3.6 27.6 8.6 27.6 13.1 27.6 16.5 24.3 16.5 19.9 16.5 15.8 13.5 12.7 9.4 12.6 10.2 8.8 12.8 5.9 16.6 3.8L13.6 0ZM33.1 0C24.9 3.4 19.5 9.6 19.5 18.2 19.5 23.6 23.1 27.6 28.1 27.6 32.6 27.6 36 24.3 36 19.9 36 15.8 33 12.7 28.9 12.6 29.7 8.8 32.3 5.9 36 3.8L33.1 0Z" />
          </svg>
          <blockquote className="h-tcar-quote">
            <p>{item.quote}</p>
          </blockquote>
        </div>
        <figcaption className="h-tcar-author">
          <span
            className="h-tcar-avatar"
            data-tone={idx % 2 === 0 ? "sage" : "warm"}
            aria-hidden="true"
          >
            {initialsOf(item.name)}
          </span>
          <span className="h-tcar-name">{item.name}</span>
        </figcaption>
      </figure>
    ));
  }

  return (
    <div
      ref={sectionRef}
      className="h-tcar"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      data-running={running}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHover(true);
      }}
      onPointerLeave={() => setHover(false)}
      onFocusCapture={pauseTemporarily}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          prev();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          next();
        }
      }}
    >
      <div className="h-tcar-head">
        <div className="h-tcar-copy">
          <h2 id="story-title">{title}</h2>
          <p className="h-tcar-caption">{caption}</p>
        </div>
        {totalPages > 1 && (
          <div className="h-tcar-arrows" aria-label="Carousel controls">
            <button
              type="button"
              className="h-tcar-btn"
              aria-label="Previous reviews"
              onClick={prev}
            >
              <Icon name="arrow" size={16} />
            </button>
            <button
              type="button"
              className="h-tcar-btn h-tcar-btn-next"
              aria-label="Next reviews"
              onClick={next}
            >
              <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </div>

      <div
        className="h-tcar-stage"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const startX = touchStartX.current;
          touchStartX.current = null;
          if (startX === null || totalPages <= 1) return;
          const delta = startX - (e.changedTouches[0]?.clientX ?? startX);
          if (Math.abs(delta) > 48) {
            if (delta > 0) next();
            else prev();
          }
        }}
      >
        {leavingSlice && (
          <div
            key={`exit-${transitionId}`}
            className="h-tcar-grid h-tcar-layer"
            data-phase="exit"
            data-cols={perPage}
            aria-hidden="true"
          >
            {renderCards(leavingSlice, "exit")}
          </div>
        )}
        <div
          key={`enter-${transitionId}-${perPage}`}
          className="h-tcar-grid h-tcar-layer"
          data-phase={transitionId > 0 ? "enter" : "idle"}
          data-cols={perPage}
        >
          {renderCards(activeSlice, "enter")}
        </div>
      </div>
    </div>
  );
}
