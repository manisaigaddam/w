"use client";
import { ReactNode, useState } from "react";
import type { Program } from "@/app/data";
export function Plan({
  program: p,
  children,
  showDraft,
  placeholders,
}: {
  program: Program;
  children: ReactNode;
  showDraft: boolean;
  placeholders: boolean;
}) {
  const [index, set] = useState(0);
  const opts = p.variants;
  const custom = opts?.[index].expect;
  const steps = Array.isArray(custom) ? custom : p.expectOverTime.steps;
  return (
    <>
      {opts && (
        <div className="wrap picker">
          <div role="group" aria-label="Program duration" className="seg">
            {opts.map(({ label }, i) => (
              <button
                key={label}
                aria-pressed={index === i}
                onClick={() => set(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <span>
            {showDraft
              ? "The comparison and timeline below follow your choice."
              : "The comparison below follows your choice."}
          </span>
        </div>
      )}
      {children}
      {opts && (
        <section className="wrap sc">
          <h2>90 days or 45 days?</h2>
          <div className="pairs">
            {opts.map((v, i) => (
              <button
                key={v.id}
                aria-pressed={index === i}
                className="card option"
                onClick={() => set(i)}
              >
                <strong>{v.label}</strong>
                {v.best}
                <span>
                  {i === 0
                    ? "8–12 kg in 3 months. Results vary."
                    : placeholders
                      ? v.typicalResult
                      : "Results vary."}
                </span>
              </button>
            ))}
          </div>
          <p>
            Same support in both. Fixed fee, no hidden charges, shared on your
            free call.
          </p>
        </section>
      )}
      {showDraft && (
        <section className="sc">
          <div className="wrap split timeline">
            <div>
              <h2>What to expect over time</h2>
              {p.expectOverTime.status.startsWith("DRAFT") && (
                <small>Draft, to be approved by Pavani.</small>
              )}
              <small>Results vary from person to person.</small>
            </div>
            <ol aria-live="polite">
              {steps
                .filter((s) => !s.text.includes("[CONFIRM"))
                .map((s) => (
                  <li key={s.label}>
                    <b>{s.label}</b>
                    <p>{s.text}</p>
                  </li>
                ))}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
