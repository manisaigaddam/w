"use client";

import { useEffect, useState } from "react";
import { config as site } from "@/site.config";

export function CtaStatusPill() {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => {
      try {
        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: site.hours.tz,
          weekday: "long",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
        }).formatToParts(new Date());
        const get = (k: string) => parts.find((p) => p.type === k)?.value || "";
        const time = `${get("hour")}:${get("minute")}`;
        setIsOpen(
          get("weekday") !== site.hours.closedDay &&
            time >= site.hours.open &&
            time < site.hours.close,
        );
      } catch {
        setIsOpen(null);
      }
    };
    check();
    const id = window.setInterval(check, 60000);
    return () => window.clearInterval(id);
  }, []);

  const label =
    isOpen === null
      ? "Mon–Sat, 9 am – 5:30 pm IST"
      : isOpen
        ? "Open now · Callback within 2 hours"
        : "Callbacks resume next working day";

  return (
    <div className="h-cta-pill">
      <i
        className={isOpen === false ? "off" : undefined}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
