"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./icon";
import { track } from "./client";

type FaqItem = { q: string; a: string };

export function FaqSection({
  items,
  title,
  caption,
  linkLabel,
  linkHref,
}: {
  items: FaqItem[];
  title: string;
  caption: string;
  linkLabel: string;
  linkHref: string;
}) {
  const baseId = useId();
  const visible = items.filter((item) => !item.a.includes("[CONFIRM"));
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "waiting" | "shown">("idle");

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("shown");
      return;
    }

    const headEls = Array.from(
      root.querySelectorAll<HTMLElement>("[data-faq-head-step]"),
    );
    const rowEls = Array.from(
      root.querySelectorAll<HTMLElement>("[data-faq-row]"),
    );

    const playEntrance = () => {
      // Nouris-style calm deceleration for FAQ header + rows; plays even on refresh at #questions.
      headEls.forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: "translateY(26px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 850,
            delay: i * 90,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
      });
      rowEls.forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: "translateY(28px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 950,
            delay: 60 + i * 85,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards",
          },
        );
      });
    };

    const rect = root.getBoundingClientRect();
    const inViewNow = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (inViewNow) {
      setState("shown");
      playEntrance();
      return;
    }

    setState("waiting");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          playEntrance();
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  function toggle(index: number, question: string) {
    setOpenIndex((prev) => {
      const next = prev === index ? null : index;
      if (next !== null) track("faq_open", { question });
      return next;
    });
  }

  return (
    <div ref={sectionRef} className="h-faq" data-faq-state={state}>
      <div className="h-faq-head">
        <h2 data-faq-head-step="">{title}</h2>
        <p className="h-faq-lead" data-faq-head-step="">
          {caption}
        </p>
        <a className="h-link" href={linkHref} data-faq-head-step="">
          {linkLabel} <Icon name="arrow" />
        </a>
      </div>
      <div className="h-faq-list">
        {visible.map((item, i) => {
          const isOpen = openIndex === i;
          const triggerId = `${baseId}-q-${i}`;
          const panelId = `${baseId}-a-${i}`;
          return (
            <div
              key={item.q}
              className="h-faq-item"
              data-faq-row=""
              data-open={isOpen ? "true" : "false"}
            >
              <h3>
                <button
                  type="button"
                  id={triggerId}
                  className="h-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(i, item.q)}
                >
                  <span>{item.q}</span>
                  <span className="h-faq-plus" aria-hidden="true" />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="h-faq-panel"
                data-open={isOpen ? "true" : "false"}
              >
                <div className="h-faq-inner">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
