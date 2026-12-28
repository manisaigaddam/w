"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./icon";

export type ProgramStage = {
  slug: string;
  href: string;
  whatsappHref: string;
  name: string;
  subtitle: string;
  duration: string;
  description: string;
  specs: [string, string][];
  image: string;
  imageAlt: string;
};

export function ProgramsShowcase({ items }: { items: ProgramStage[] }) {
  const [active, setActive] = useState(0);

  return (
    <div
      className="h-programs h-stage-row"
      role="region"
      aria-label="Featured programs"
    >
      {items.map((item, i) => {
        const isOpen = active === i;
        const panelId = `prog-stage-${item.slug}`;

        return (
          <article
            key={item.slug}
            className="h-stage-col"
            data-active={isOpen ? "true" : "false"}
            onMouseEnter={() => {
              if (
                typeof window !== "undefined" &&
                window.matchMedia("(min-width: 1024px) and (hover: hover)")
                  .matches
              ) {
                setActive(i);
              }
            }}
          >
            <button
              type="button"
              className="h-stage-photo"
              aria-expanded={isOpen}
              aria-controls={panelId}
              aria-label={`${item.name} — ${item.subtitle}`}
              onClick={() => {
                if (
                  typeof window !== "undefined" &&
                  window.matchMedia("(min-width: 1024px)").matches
                ) {
                  setActive(i);
                }
              }}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                width={720}
                height={900}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 320px"
              />
              <span className="h-stage-scrim" aria-hidden="true" />
              <span className="h-stage-overlay" aria-hidden="true">
                <span className="h-stage-overlay-title">{item.name}</span>
                <span className="h-stage-overlay-sub">{item.subtitle}</span>
              </span>
            </button>

            <div
              id={panelId}
              className="h-stage-body"
              data-open={isOpen ? "true" : "false"}
            >
              <div className="h-stage-inner">
                <span className="h-stage-dur">{item.duration}</span>
                <h3 className="h-stage-title">{item.name}</h3>
                <p className="h-stage-sub">{item.subtitle}</p>
                <p className="h-stage-desc">{item.description}</p>

                <dl className="h-stage-specs">
                  {item.specs.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="h-stage-foot">
                  <a
                    href={item.href}
                    data-program={item.slug}
                    className="h-stage-link"
                  >
                    Explore program <Icon name="arrow" size={15} />
                  </a>
                  <a
                    href={item.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-stage-wa"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
