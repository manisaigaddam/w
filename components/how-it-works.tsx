"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Step = {
  title: string;
  description: string;
  meta: string;
};

export function HowItWorks({ steps }: { steps: Step[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(1 / steps.length);
  const [state, setState] = useState<"idle" | "waiting" | "shown">("idle");

  useEffect(() => {
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const introEls = Array.from(
      root.querySelectorAll<HTMLElement>("[data-how-intro-step]"),
    );
    const stepInners = Array.from(
      root.querySelectorAll<HTMLElement>("[data-how-step-inner]"),
    );

    const playEntrance = () => {
      if (reduced) return;
      introEls.forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: "translateY(22px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 780,
            delay: i * 80,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
      });
      stepInners.forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: "translateY(20px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 800,
            delay: 50 + i * 80,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards",
          },
        );
      });
    };

    if (reduced) {
      setState("shown");
    } else {
      const rect = root.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        setState("shown");
        playEntrance();
      } else {
        setState("waiting");
        const enterIo = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setState("shown");
              playEntrance();
              enterIo.disconnect();
            }
          },
          { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
        );
        enterIo.observe(root);
      }
    }

    // Proportional scroll progress anchored to the list container:
    // top of #how = step 1 (0.25), bottom of #how = step 4 (1.0), always strictly monotonic.
    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const lr = list.getBoundingClientRect();
      const firstH =
        list.firstElementChild?.getBoundingClientRect().height || 180;
      const lastH =
        list.lastElementChild?.getBoundingClientRect().height || 180;
      const triggerY = Math.min(window.innerHeight * 0.36, 300);
      const span = Math.max(1, lr.height - (firstH + lastH) * 0.45);
      const raw = (triggerY - lr.top) / span;
      const clamped = Math.max(0, Math.min(1, raw));
      const idx = Math.min(
        steps.length - 1,
        Math.floor(clamped * steps.length - 0.001 + (clamped === 0 ? 0 : 0)),
      );
      setActiveIndex(clamped <= 0 ? 0 : idx);
      setProgress(Math.max(1 / steps.length, (idx + 1) / steps.length));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [steps.length]);

  return (
    <div ref={rootRef} className="h-how" data-how-state={state}>
      <div className="h-how-intro">
        <div className="h-how-title-row" data-how-intro-step="">
          <h2>How it works</h2>
          <span className="h-how-counter" aria-live="polite">
            {activeIndex + 1} / {steps.length}
          </span>
        </div>
        <div
          className="h-how-progress"
          aria-hidden="true"
          data-how-intro-step=""
        >
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <p data-how-intro-step="">
          Simple, structured, and built around your schedule. Fully online.
        </p>
        <div className="h-how-photo" data-how-intro-step="">
          <Image
            src="/pavani-consult.webp"
            width={1200}
            height={800}
            alt="Dietitian Pavani on an online video consultation at her desk, taking handwritten notes"
            sizes="(max-width: 740px) 100vw, 480px"
          />
        </div>
      </div>

      <ol ref={listRef} className="h-how-list">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="h-how-step"
            data-how-step=""
            data-active={activeIndex === i ? "true" : "false"}
          >
            <div className="h-how-row" data-how-step-inner="">
              <span className="h-how-num" aria-hidden="true">
                {i + 1}
              </span>
              <div className="h-how-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="h-how-meta">{step.meta}</span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
