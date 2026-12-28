import Image from "next/image";
import { ReactNode } from "react";
import { programs, programPath, Program, request, chat } from "@/app/data";
import { config as site } from "@/site.config";
import { Icon } from "./icon";
import { Carousel } from "./client";
import { FooterWordmark } from "./footer-wordmark";
import { Button } from "./ui/button";
import clients from "@/content/clients.json";
const { reviews, stories } = clients;
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <a href="/" className="plate" aria-label="Heal2Fit home">
      <Image
        width={onDark ? 450 : 360}
        height={onDark ? 150 : 134}
        src={onDark ? "/logo-night.png" : "/logo.webp"}
        alt={site.brand}
        priority={onDark}
      />
    </a>
  );
}
export function Pending({ children }: { children: ReactNode }) {
  return site.placeholders ? (
    <p className="pending">[PENDING] {children}</p>
  ) : null;
}
function SocialLinks() {
  const links = [
    { name: "WhatsApp", href: chat(), icon: <Icon name="chat" size={23} /> },
    {
      name: "Instagram",
      href: "https://www.instagram.com/" + site.instagram + "/",
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle
            cx="17.6"
            cy="6.4"
            r="1.2"
            stroke="none"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: site.social.YouTube,
      icon: (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M12 4C8 4 4 4.2 2.8 4.9 1.3 5.7 1 8.3 1 12s.3 6.3 1.8 7.1C4 19.8 8 20 12 20s8-.2 9.2-.9C22.7 18.3 23 15.7 23 12s-.3-6.3-1.8-7.1C20 4.2 16 4 12 4ZM10 8.3v7.4l6.3-3.7Z"
          />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: site.social.Facebook,
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M23 12a11 11 0 1 0-12.7 10.87v-7.69H7.5V12h2.8V9.57c0-2.77 1.65-4.3 4.16-4.3 1.2 0 2.47.22 2.47.22v2.7h-1.4c-1.37 0-1.8.85-1.8 1.72V12h3.06l-.49 3.18h-2.57v7.69A11 11 0 0 0 23 12Z" />
        </svg>
      ),
    },
  ];
  return (
    <div className="h-socials">
      {links.map(({ name, href, icon }) =>
        href ? (
          <a
            key={name}
            aria-label={name}
            title={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {icon}
          </a>
        ) : (
          <span
            key={name}
            role="img"
            aria-label={name + " link pending"}
            title={name + " link pending"}
          >
            {icon}
          </span>
        ),
      )}
    </div>
  );
}
export function Footer() {
  return (
    <footer className="h-footer">
      <div className="h-frame">
        <div className="h-columns">
          <div>
            <Logo />
            <p>
              Clinical dietitians helping you lose weight and feel better — 100%
              online, worldwide.
            </p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="/about/">About us</a>
            <a href="/#how">How it works</a>
            {site.media && <a href="/#reviews">Client reviews</a>}
            <a href="/faq/">FAQs</a>
            <a href="/contact/">Contact us</a>
          </div>
          <div>
            <h3>Programs</h3>
            {programs.map((p) => (
              <a key={p.slug} href={programPath(p)}>
                {p.name}
              </a>
            ))}
          </div>
          <div>
            <h3>Contact</h3>
            {site.phones.map((n, i) => (
              <a key={n} href={"tel:" + site.phonesE164[i]}>
                +91 {n}
              </a>
            ))}
            <a href={"mailto:" + site.email}>{site.email}</a>
            <p>
              {site.location}
              <br />
              {site.hours.label}
            </p>
          </div>
          <div className="h-connect">
            <h3>Connect</h3>
            <SocialLinks />
          </div>
        </div>
        <div className="h-bottom">
          <span>© {new Date().getFullYear()} Heal2Fit</span>
          <a href="/privacy/">Privacy Policy</a>
          <a href="/terms/">Terms &amp; Conditions</a>
          <a href="/terms/#refund">Refund Policy</a>
        </div>
      </div>
      <div className="h-frame">
        <FooterWordmark />
      </div>
    </footer>
  );
}
export function Actions({ p, explore }: { p?: Program; explore?: boolean }) {
  return (
    <div className="actions flex flex-wrap gap-3">
      <Button asChild>
        <a href={request(p)}>
          Free Consultation <Icon name="arrow" />
        </a>
      </Button>
      {explore && (
        <Button asChild variant="outline">
          <a href="/programs/">
            Explore Programs <Icon name="arrow" />
          </a>
        </Button>
      )}
    </div>
  );
}
export function Close({ p, title }: { p?: Program; title?: string }) {
  return (
    <section className="tint end">
      <div className="wrap split">
        <div>
          <h2>
            {title ||
              (p
                ? "Not sure yet? Ask us first."
                : "Your first consultation is free.")}
          </h2>
          <p>
            {p
              ? site.refundLine
              : "Tell us your goal. We call you back within 2 hours in office hours, Monday to Saturday."}
          </p>
        </div>
        <Actions p={p} />
      </div>
    </section>
  );
}
export function Hero({
  children,
  styleName = "",
}: {
  children: ReactNode;
  styleName?: string;
}) {
  return (
    <section className={"hero " + styleName}>
      <div className="wrap relative">{children}</div>
    </section>
  );
}
export function Portrait({ badges = false }: { badges?: boolean }) {
  return (
    <div className="portrait a5">
      <div className="ring" />
      <div className="ring inner" />
      <Image
        src="/pavani.webp"
        alt="Dietitian Pavani"
        width={960}
        height={1200}
        priority
        className="arch"
      />
      <div className="floating years">
        <b>15+ years</b>clinical experience
      </div>
      {badges && (
        <>
          <div className="floating clinical">
            <Icon name="check" size={17} />
            Clinical dietitians
          </div>
          <div className="floating natural">
            <Icon name="leaf" size={17} />
            No supplements
          </div>
          <span className="leafMark" aria-hidden="true" />
        </>
      )}
    </div>
  );
}
export function Programs({
  except,
  overview = false,
}: {
  except?: Program;
  overview?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-[18px] programs">
      {programs.map((p, i) =>
        p === except ? null : (
          <a
            key={p.slug}
            href={programPath(p)}
            className="card lift program"
            data-program={p.slug}
          >
            <div className="flex justify-between items-center">
              <span className="tile">
                <Icon name={p.icon} size={26} />
              </span>
              <Icon name="arrow" />
            </div>
            <b>{p.name}</b>
            <span className="duration">
              {i === 1 ? "PCOD/PCOS · " : i === 2 ? "Thyroid · " : ""}
              {p.duration}
            </span>
            {overview && <p>{p.cardLine}</p>}
          </a>
        ),
      )}
    </div>
  );
}
export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="questions">
      {items
        .filter((item) => !item.a.includes("[CONFIRM"))
        .map((item) => (
          <details key={item.q}>
            <summary>
              {item.q}
              <Icon name="down" />
            </summary>
            <div>{item.a}</div>
          </details>
        ))}
    </div>
  );
}
export function Steps({
  list = site.howItWorksShort,
  pregnancy = false,
}: {
  list?: { t: string; d: string }[];
  pregnancy?: boolean;
}) {
  return (
    <ol className="steps">
      {list.map(({ t, d }, i) => (
        <li key={t}>
          <span>{i + 1}</span>
          <div>
            <b>{pregnancy && i === 3 ? "Daily support" : t}</b>
            <p>
              {pregnancy && i === 3
                ? "Food photos, WhatsApp and plan updates every 15 days."
                : d}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
export function Reviews({ photos = false }: { photos?: boolean }) {
  if (!site.media)
    return (
      <Pending>
        {photos ? "Transformations" : "Reviews"} with written consent
      </Pending>
    );
  return (
    <section
      className={photos ? "sc" : "sc tint"}
      id={photos ? "transformations" : "reviews"}
    >
      <div className="wrap">
        <Carousel title={photos ? "Transformations" : "What clients say"}>
          {photos
            ? stories.map(([name, start, end], i) => (
                <figure className="card" key={name}>
                  <Image
                    src={"/stories/" + i + ".webp"}
                    alt={name + " before and after the 90-day program"}
                    width={720}
                    height={900}
                  />
                  <figcaption>
                    <b>{name}</b>
                    <p>
                      {start} kg to {end} kg · 90 days
                    </p>
                  </figcaption>
                </figure>
              ))
            : reviews
                .filter((row) => !row[3])
                .map(([name, quote]) => (
                  <blockquote className="card" key={name}>
                    <span aria-hidden="true">“</span>
                    <p>{quote}</p>
                    <b>{name}</b>
                  </blockquote>
                ))}
        </Carousel>
        <small>
          {site.resultsLine}
          {photos && process.env.CONSENT_CONFIRMED === "true"
            ? " Shared with permission."
            : ""}
        </small>
      </div>
    </section>
  );
}
