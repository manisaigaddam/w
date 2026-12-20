"use client";
import { useState, useEffect, useRef, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { config as site } from "@/site.config";
import { programs, chat, request, programPath } from "@/app/data";
import { Icon } from "./icon";
export function track(name: string, params: Record<string, string> = {}) {
  if (site.analytics)
    (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.(
      "event",
      name,
      params,
    );
}
export function Navigation({ logo }: { logo: ReactNode }) {
  const path = usePathname();
  const current = programs.find((p) => programPath(p) === path);
  const [open, setOpen] = useState(false),
    [drop, setDrop] = useState(false);
  const menu = useRef<HTMLButtonElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    function click(e: MouseEvent) {
      const el = e.target as Element;
      if (!header.current?.contains(el) || el.closest("a")) {
        setOpen(false);
        setDrop(false);
      }
      const a = el.closest("a");
      if (!a) return;
      if (a.hostname === "wa.me") track("whatsapp_click", { page: path });
      if (a.protocol === "tel:") track("call_click", { number: a.pathname });
      if (a.dataset.program)
        track("program_card_click", { program: a.dataset.program });
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (drop) {
          setDrop(false);
          trigger.current?.focus();
        } else if (open) {
          setOpen(false);
          menu.current?.focus();
        }
      }
    }
    function toggle(e: Event) {
      const el = e.target;
      if (el instanceof HTMLDetailsElement && el.open)
        track("faq_open", {
          question: el.querySelector("summary")?.textContent || "",
        });
    }
    document.addEventListener("click", click);
    document.addEventListener("keydown", escape);
    document.addEventListener("toggle", toggle, true);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("toggle", toggle, true);
    };
  }, [open, drop, path]);
  function change() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
    track("theme_toggle", { theme });
  }
  const cta = (
    <a
      className="btn pri"
      href={path === "/contact/" ? "#consultation" : request(current)}
    >
      Free Consultation <Icon name="arrow" />
    </a>
  );
  const link = (name: string, href: string) => (
    <a aria-current={path === href ? "page" : undefined} href={href}>
      {name}
    </a>
  );
  return (
    <>
      <header
        ref={header}
        className="deep"
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setOpen(false);
            setDrop(false);
          }
        }}
      >
        <div className="wrap bar flex items-center justify-between">
          {logo}
          <div className="tools flex gap-2 items-center">
            <div className="desktop">{cta}</div>
            <button
              onClick={change}
              className="round theme"
              aria-label="Switch light or dark theme"
            >
              <Icon name="sun" />
              <Icon name="moon" />
            </button>
            <button
              className="round mobile"
              ref={menu}
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="nav"
              onClick={() => {
                setOpen(!open);
                setDrop(false);
              }}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
          <nav id="nav" className={open ? "shown" : ""} aria-label="Main">
            {link("Home", "/")}
            <div
              className="dropdown"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setDrop(false);
              }}
            >
              <button
                ref={trigger}
                className={path.startsWith("/programs") ? "active" : ""}
                aria-expanded={drop}
                onClick={() => setDrop(!drop)}
              >
                Programs <Icon name="down" size={16} />
              </button>
              {drop && (
                <div className="options">
                  {link("All programs", "/programs/")}
                  {programs.map((p) => (
                    <a key={p.slug} href={programPath(p)}>
                      <Icon name={p.icon} />
                      {p.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {link("About", "/about/")}
            {link("FAQ", "/faq/")}
            {link("Contact", "/contact/")}
          </nav>
        </div>
      </header>
      <div className="mobile dock">
        <a className="btn sec" href={chat(current)}>
          <Icon name="chat" />
          WhatsApp
        </a>
        {cta}
      </div>
    </>
  );
}
export function Status() {
  const [open, setOpen] = useState<boolean>();
  useEffect(() => {
    function check() {
      try {
        const t = new Intl.DateTimeFormat("en-GB", {
          timeZone: site.hours.tz,
          weekday: "long",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23",
        }).formatToParts(new Date());
        const part = (key: string) => t.find((p) => p.type === key)!.value;
        const time = part("hour") + ":" + part("minute");
        setOpen(
          part("weekday") !== site.hours.closedDay &&
            time >= site.hours.open &&
            time < site.hours.close,
        );
      } catch {
        setOpen(undefined);
      }
    }
    check();
    let timer = setInterval(check, 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="a1 status">
      {open === undefined ? (
        site.hours.label
      ) : (
        <span className="pill">
          <i className={open ? "dot" : "dot off"} />
          {open ? site.statusChip.open : site.statusChip.closed}
        </span>
      )}
    </div>
  );
}
export function Counter({ n }: { n: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const now = performance.now();
      function draw(t: number) {
        const f = Math.min(1, Math.max(0, (t - now) / 1800));
        el.textContent = String(Math.round(n * (1 - (1 - f) ** 3)));
        if (f < 1) id = requestAnimationFrame(draw);
      }
      id = requestAnimationFrame(draw);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
    };
  }, [n]);
  return <span ref={ref}>{n}</span>;
}
export function Pause() {
  const [paused, set] = useState(false);
  return (
    <button
      className="round pauseMotion"
      aria-label={paused ? "Resume motion" : "Pause motion"}
      onClick={() => {
        document.documentElement.classList.toggle("paused", !paused);
        set(!paused);
      }}
    >
      <Icon name={paused ? "play" : "pause"} size={16} />
    </button>
  );
}
export function Carousel({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  function move(dir: number) {
    const box = ref.current!,
      step = box.children[0].getBoundingClientRect().width + 18;
    const end = box.scrollWidth - box.clientWidth;
    box.scrollTo({
      left:
        dir === 1 && box.scrollLeft >= end - 2
          ? 0
          : dir === -1 && box.scrollLeft < 2
            ? end
            : box.scrollLeft + dir * step,
    });
  }
  return (
    <>
      <div className="flex justify-between items-center gap-3">
        <h2>{title}</h2>
        <div className="flex gap-2">
          <button
            className="round prev"
            aria-label={"Previous · " + title}
            onClick={() => move(-1)}
          >
            <Icon name="arrow" />
          </button>
          <button
            className="round"
            aria-label={"Next · " + title}
            onClick={() => move(1)}
          >
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      <div
        className="rail"
        ref={ref}
        tabIndex={0}
        role="region"
        aria-label={title}
      >
        {children}
      </div>
    </>
  );
}
