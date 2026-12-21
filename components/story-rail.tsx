"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";

function stride(track: HTMLDivElement) {
  return (
    track.children[1].getBoundingClientRect().left -
    track.children[0].getBoundingClientRect().left
  );
}

export function StoryRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const forward = useRef(true);
  const drag = useRef<{ x: number; offset: number; index: number } | null>(
    null,
  );
  const [current, setCurrent] = useState(0);
  const [last, setLast] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const el = ref.current!;
    if (el.children.length < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(motion.matches);
    const measure = () => {
      const width = stride(el);
      if (!width) return;
      const end = Math.round((el.scrollWidth - el.clientWidth) / width);
      setLast(end);
      setCurrent(Math.max(0, Math.min(end, Math.round(el.scrollLeft / width))));
    };
    const resize = new ResizeObserver(measure);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= 0.45),
      { threshold: 0.45 },
    );
    updateMotion();
    measure();
    motion.addEventListener("change", updateMotion);
    el.addEventListener("scroll", measure, { passive: true });
    resize.observe(el);
    observer.observe(el);
    return () => {
      resize.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
      el.removeEventListener("scroll", measure);
    };
  }, []);

  function go(index: number) {
    const el = ref.current!;
    el.scrollTo({ left: index * stride(el) });
  }

  const running = visible && !reduced && !paused && !hover && last > 0;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (current === last) forward.current = false;
      if (current === 0) forward.current = true;
      go(current + (forward.current ? 1 : -1));
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [current, last, running]);

  function choose(index: number) {
    setPaused(true);
    go(Math.min(last, Math.max(0, index)));
  }

  return (
    <div
      className="h-gallery"
      role="group"
      aria-roledescription="carousel"
      aria-label="Client transformations and reviews"
      data-running={running}
      onPointerEnter={(e) => setHover(e.pointerType === "mouse")}
      onPointerLeave={() => setHover(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <div
        className="h-track"
        ref={ref}
        tabIndex={last > 0 ? 0 : undefined}
        aria-label="Client stories"
        role="region"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          drag.current = {
            x: e.clientX,
            offset: e.currentTarget.scrollLeft,
            index: current,
          };
        }}
        onPointerMove={(e) => {
          const start = drag.current;
          if (!start || !(e.buttons & 1)) return;
          const el = e.currentTarget;
          if (!el.hasPointerCapture(e.pointerId)) {
            if (Math.abs(e.clientX - start.x) < 6) return;
            el.setPointerCapture(e.pointerId);
            el.dataset.dragging = "true";
            setPaused(true);
          }
          el.scrollLeft = start.offset + start.x - e.clientX;
        }}
        onPointerUp={(e) => {
          const start = drag.current;
          drag.current = null;
          const el = e.currentTarget;
          if (!start || !el.dataset.dragging) return;
          delete el.dataset.dragging;
          const delta = (start.x - e.clientX) / stride(el);
          choose(
            start.index + Math.sign(delta) * Math.floor(Math.abs(delta) + 0.8),
          );
        }}
        onPointerCancel={(e) => {
          drag.current = null;
          delete e.currentTarget.dataset.dragging;
        }}
        onTouchMove={() => setPaused(true)}
        onWheel={(e) => {
          if (e.deltaX) setPaused(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            choose(current + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        {children}
      </div>
      {last > 0 && (
        <>
          <button
            className="h-side h-back"
            aria-label="Previous story"
            onClick={() => choose(current === 0 ? last : current - 1)}
          >
            <Icon name="down" />
          </button>
          <button
            className="h-side h-next"
            aria-label="Next story"
            onClick={() => choose(current === last ? 0 : current + 1)}
          >
            <Icon name="down" />
          </button>
          <div className="h-dots">
            {Array.from({ length: last + 1 }, (_, i) => (
              <button
                key={i}
                aria-label={"Show story " + (i + 1)}
                aria-current={i === current ? "true" : undefined}
                onClick={() => choose(i)}
              >
                <span />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
