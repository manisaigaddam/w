import Image from "next/image";
import { ReactNode } from "react";
import { programs, programPath, Program, request } from "@/app/data";
import { config as site } from "@/site.config";
import { Icon } from "./icon";
import { Carousel } from "./client";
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
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Logo />
            <p>{site.location}</p>
            <p>{site.hours.label}</p>
          </div>
          <div>
            {site.phones.map((n, i) => (
              <a key={n} href={"tel:" + site.phonesE164[i]}>
                <Icon name="call" size={17} />
                {n}
              </a>
            ))}
            <a href={"mailto:" + site.email}>
              <Icon name="mail" size={17} />
              {site.email}
            </a>
            {Object.entries(site.social).map(([name, url]) => (
              <a key={name} href={url}>
                {name}
              </a>
            ))}
          </div>
          <div className="links">
            <a href="/programs/">Programs</a>
            <a href="/about/">About</a>
            <a href="/faq/">FAQ</a>
            <a href="/contact/">Contact</a>
            <a href="/#how">How it works</a>
            {site.media && <a href="/#reviews">Reviews</a>}
          </div>
        </div>
        <div className="legal">
          <span>
            Results vary. Nutrition support works alongside your doctor’s care.
            Payments are non-refundable once made.
          </span>
          <a href="/privacy/">Privacy</a>
          <a href="/terms/">Terms and refund policy</a>
        </div>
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
    <section className="deep end">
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
    <section className={"hero deep " + styleName}>
      <div className="glow" />
      <div className="glow second" />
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
            : reviews.map(([name, quote]) => (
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
