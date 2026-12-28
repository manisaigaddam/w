"use client";
import { useState, useEffect, useRef, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { config as site } from "@/site.config";
import { programs, chat, request, programPath } from "@/app/data";
import { Icon } from "./icon";
import { Button } from "./ui/button";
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
    [drop, setDrop] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLButtonElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  function cancelClose() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }
  function scheduleClose() {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setDrop(false), 140);
  }
  function isDesktopHover() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px) and (hover: hover)").matches
    );
  }
  useEffect(() => () => cancelClose(), []);
  useEffect(() => {
    let raf = 0;
    let currentScrolled = false;
    const sync = () => {
      raf = 0;
      const y = window.scrollY;
      // Hysteresis prevents rapid flicker around the threshold during fast scrolling.
      const next = currentScrolled ? y > 12 : y > 40;
      if (next !== currentScrolled) {
        currentScrolled = next;
        setScrolled(next);
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(sync);
    };
    currentScrolled = window.scrollY > 40;
    setScrolled(currentScrolled);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);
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
  /* Light/dark theme switcher commented out — daylight palette locked site-wide.
  function change() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
    track("theme_toggle", { theme });
  }
  */
  const link = (name: string, href: string) => (
    <a aria-current={path === href ? "page" : undefined} href={href}>
      {name}
    </a>
  );
  return (
    <>
      <header
        ref={header}
        className="site-header"
        data-scrolled={scrolled ? "true" : "false"}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setOpen(false);
            setDrop(false);
          }
        }}
      >
        <div
          className="bar flex items-center justify-between"
          data-open={open ? "true" : "false"}
        >
          {logo}
          <div className="tools flex items-center">
            <Button asChild>
              <a
                href={path === "/contact/" ? "#consultation" : request(current)}
              >
                Free Consultation <Icon name="arrow" />
              </a>
            </Button>
            {/* Theme toggle commented out intentionally.
            <Button
              variant="ghost"
              onClick={change}
              className="theme"
              aria-label="Switch light or dark theme"
            >
              <Icon name="sun" />
              <Icon name="moon" />
            </Button>
            */}
            <Button
              variant="ghost"
              className="mobile"
              ref={menu}
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="nav"
              onClick={() => {
                setOpen(!open);
                setDrop(false);
              }}
            >
              <span className="menuLines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </Button>
          </div>
          <nav
            id="nav"
            className={open ? "shown" : ""}
            data-open={open ? "true" : "false"}
            aria-label="Main"
          >
            <div className="nav-inner">
              <div className="nav-links">
                {link("Home", "/")}
                <div
                  className="dropdown"
                  data-open={drop ? "true" : "false"}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse" && isDesktopHover()) {
                      cancelClose();
                      setDrop(true);
                    }
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse" && isDesktopHover()) {
                      scheduleClose();
                    }
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget))
                      setDrop(false);
                  }}
                >
                  <div className="drop-row">
                    <a
                      href="/programs/"
                      aria-current={path === "/programs/" ? "page" : undefined}
                      className={
                        path.startsWith("/programs") ? "active" : undefined
                      }
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          cancelClose();
                          setDrop(true);
                        }
                      }}
                    >
                      Programs
                    </a>
                    <button
                      type="button"
                      ref={trigger}
                      className="drop-toggle"
                      aria-label="Toggle programs menu"
                      aria-expanded={drop}
                      aria-controls="programs-menu"
                      onClick={() => {
                        cancelClose();
                        setDrop(!drop);
                      }}
                    >
                      <Icon name="down" size={16} />
                    </button>
                  </div>
                  <div
                    id="programs-menu"
                    className="options-shell"
                    data-open={drop ? "true" : "false"}
                    aria-hidden={!drop}
                  >
                    <div className="options">
                      <a
                        href="/programs/"
                        tabIndex={drop ? undefined : -1}
                        aria-current={
                          path === "/programs/" ? "page" : undefined
                        }
                      >
                        All programs
                      </a>
                      {programs.map((p) => (
                        <a
                          key={p.slug}
                          href={programPath(p)}
                          tabIndex={drop ? undefined : -1}
                          aria-current={
                            path === programPath(p) ? "page" : undefined
                          }
                        >
                          <Icon name={p.icon} />
                          {p.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                {link("About", "/about/")}
                {link("FAQ", "/faq/")}
                {link("Contact", "/contact/")}
              </div>
              <div className="nav-contact">
                <div className="nav-contact-actions">
                  <a
                    href={chat(current)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="chat" size={17} /> WhatsApp
                  </a>
                  <a href={"tel:" + site.phonesE164[0]}>
                    <Icon name="call" size={17} /> Call
                  </a>
                </div>
                <p>Mon–Sat, 9:00 am – 5:30 pm IST</p>
              </div>
            </div>
          </nav>
        </div>
      </header>
      <div
        className="nav-backdrop"
        data-open={open ? "true" : "false"}
        aria-hidden="true"
        onClick={() => {
          setOpen(false);
          setDrop(false);
        }}
      />
      <a
        className="whatsapp"
        href={chat(current)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
        title="Chat on WhatsApp"
      >
        <Icon name="chat" size={32} />
      </a>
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
        <>
          <i className={open ? "dot" : "dot off"} aria-hidden="true" />
          <span>{open ? site.statusChip.open : site.statusChip.closed}</span>
        </>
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
