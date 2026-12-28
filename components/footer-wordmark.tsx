"use client";

import { useEffect, useRef, useState } from "react";

const SEGMENTS = [
  { text: "Heal", color: "#0F6E5D" },
  { text: "2", color: "#F58220" },
  { text: "Fit", color: "#2F8240" },
];

export function FooterWordmark() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [ratio, setRatio] = useState(3.7);

  useEffect(() => {
    const measure = () => {
      const el = measureRef.current;
      if (!el) return;
      const w = el.getBoundingClientRect().width;
      if (w > 0) setRatio(w / 100);
    };
    measure();
    document.fonts?.ready.then(measure);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pieces = Array.from(
      wrap.querySelectorAll<HTMLElement>("[data-wm-piece]"),
    );

    // Masked curtain-up reveal (services-page10 pattern), WAAPI so JS-off stays visible.
    const play = () => {
      pieces.forEach((el, i) => {
        el.animate(
          [
            { transform: "translateY(108%)" },
            { transform: "translateY(0)" },
          ],
          {
            duration: 860,
            delay: i * 95,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
      });
    };

    const rect = wrap.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      play();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="h-wordmark-wrap" aria-hidden="true">
      <div
        className="h-wordmark"
        style={{ "--wm-ratio": ratio.toFixed(4) } as React.CSSProperties}
      >
        {SEGMENTS.map((seg) => (
          <span key={seg.text} className="h-wm-mask">
            <span
              className="h-wm-piece"
              data-wm-piece=""
              style={{ color: seg.color }}
            >
              {seg.text}
            </span>
          </span>
        ))}
      </div>
      <span ref={measureRef} className="h-wordmark-measure">
        Heal2Fit
      </span>
    </div>
  );
}
