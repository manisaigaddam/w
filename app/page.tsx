import Image from "next/image";
import { HomeEnd } from "@/components/home-end";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { meta, programPath, programs, request } from "./data";
import { config as site } from "@/site.config";

export const metadata = meta("/", site.brand, site.positioning);

const bentoCopy: Record<
  string,
  { tag: string; headline: string; description: string; art: string; stat?: string }
> = {
  "weight-loss": {
    tag: "Primary Program",
    headline: "Weight Loss Challenge",
    description:
      "Sustainable fat loss built around your routine — with weekly check-ins, live home yoga, and zero crash diets or pills.",
    art: "/programs/bento-weight-loss.webp",
    stat: "8–12 kg typical · 90 days",
  },
  "pcod-pcos": {
    tag: "PCOD & PCOS",
    headline: "Rebalance Her",
    description:
      "Support regular cycles, hormones, skin and healthy weight with personalised, cycle-aware plans.",
    art: "/programs/bento-pcod-pcos.webp",
  },
  thyroid: {
    tag: "Thyroid Health",
    headline: "ThyroVive",
    description:
      "Build steadier energy and manage weight with routines timed smoothly around your thyroid care.",
    art: "/programs/bento-thyroid.webp",
  },
  diabetes: {
    tag: "Blood Sugar",
    headline: "Diabetes Reset",
    description:
      "Steady blood sugars with practical, balanced plans guided by your readings and daily life.",
    art: "/programs/bento-diabetes.webp",
  },
};

const flagshipSlug = "weight-loss";
const secondarySlugs = ["pcod-pcos", "thyroid", "diabetes"];
const flagship = programs.find((p) => p.slug === flagshipSlug)!;
const secondaryPrograms = secondarySlugs
  .map((slug) => programs.find((p) => p.slug === slug))
  .filter((p): p is (typeof programs)[number] => Boolean(p));

const trustPoints = [
  "8–12 kg typical in 90 days",
  "No supplements",
  "No crash diets",
  "Live yoga & workouts",
];

const support = [
  [
    "Meals you can share",
    "family-lunch",
    "Keep rice, roti and your family’s favourite dishes on the table. Your dietitian works out the portions and combinations for you.",
  ],
  [
    "Guidance from a clinical dietitian",
    "home-kitchen",
    "Talk through your health history, food preferences and daily schedule with a dietitian who works alongside your doctor’s advice.",
  ],
  [
    "Movement on your schedule",
    "home-yoga",
    "Join a live yoga or workout session from home, or follow a recording when you have time.",
  ],
  [
    "Feedback between calls",
    "rice-and-dal",
    "Share meal photos with your dietitian on WhatsApp. Your feedback and measurements help the team adjust your plan.",
  ],
];

const process = [
  [
    "Tell us your goal",
    "A free call helps you compare programs, ask about fees and decide whether to join.",
  ],
  [
    "Meet your dietitian",
    "After enrolment, discuss your health history, routine and preferences on a video call.",
  ],
  [
    "Start your plan",
    "Your dietitian walks you through your meals, portions and movement routine.",
  ],
  [
    "Review together",
    "Share updates and adjust your plan weekly, or every 15 days during Pregnancy Care.",
  ],
];

export default function Home() {
  const lead = bentoCopy[flagship.slug];
  return (
    <div className="h-home">
      <section className="h-cover">
        <Image
          src="/hero-calm.webp"
          width={1344}
          height={756}
          alt=""
          priority
        />
        <div className="h-frame h-hero-inner">
          <div className="h-hero-copy">
            <span className="h-eyebrow">
              15+ years clinical experience · 100% online
            </span>
            <h1>
              Feel more like
              <br />
              yourself again.
            </h1>
            <p>
              Sustainable weight loss and hormone care, guided by clinical
              dietitians — built for real life, worldwide.
            </p>
            <div className="h-buttons">
              <a className="h-cta h-hero-primary" href={request()}>
                Free Consultation <Icon name="arrow" size={17} />
              </a>
              <a className="h-cta outline h-hero-secondary" href="/programs/">
                Explore Programs <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
          <ul className="h-hero-proof" aria-label="Program highlights">
            {trustPoints.map((item) => (
              <li key={item}>
                <Icon name="check" size={15} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="programs" className="h-frame h-section">
        <Reveal>
          <div className="h-title">
            <div>
              <span className="h-kicker">Programs</span>
              <h2>Find your program</h2>
            </div>
            <a href="/programs/" className="h-link">
              View all programs <Icon name="arrow" />
            </a>
          </div>
          <div className="h-programs h-bento">
            <a
              href={programPath(flagship)}
              data-program={flagship.slug}
              className="h-bento-lead"
              aria-label={lead.headline + " – " + flagship.name}
            >
              <div className="h-bento-content">
                <div className="h-bento-meta">
                  <span className="h-bento-tag">{lead.tag}</span>
                  {lead.stat && (
                    <span className="h-bento-stat">{lead.stat}</span>
                  )}
                </div>
                <h3>
                  {lead.headline} <Icon name="arrow" size={24} />
                </h3>
                <p>{lead.description}</p>
                <div className="h-bento-foot">
                  <span className="h-bento-dur">{flagship.duration}</span>
                  <span className="h-bento-more">
                    Explore plan <Icon name="arrow" size={16} />
                  </span>
                </div>
              </div>
              <div className="h-bento-art">
                <Image
                  src={lead.art}
                  width={1280}
                  height={720}
                  alt=""
                  sizes="(max-width: 1023px) 100vw, 560px"
                />
              </div>
            </a>
            {secondaryPrograms.map((p) => {
              const info = bentoCopy[p.slug];
              return (
                <a
                  href={programPath(p)}
                  data-program={p.slug}
                  key={p.slug}
                  className="h-bento-card"
                  aria-label={info.tag + " – " + p.name}
                >
                  <div className="h-bento-art">
                    <Image
                      src={info.art}
                      width={960}
                      height={720}
                      alt=""
                      sizes="(max-width: 740px) 100vw, 380px"
                    />
                  </div>
                  <div className="h-bento-content">
                    <span className="h-bento-tag">{info.tag}</span>
                    <h3>
                      {info.headline} <Icon name="arrow" size={21} />
                    </h3>
                    <p>{info.description}</p>
                    <div className="h-bento-foot">
                      <span className="h-bento-dur">{p.duration}</span>
                      <span className="h-bento-more">
                        Learn more <Icon name="arrow" size={15} />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="h-why" id="why">
        <div className="h-frame h-section">
          <div className="h-options">
            <h2>Why Heal2Fit?</h2>
            <div className="h-options-stage">
              {support.map(([title, image, description], index) => (
                <label key={image}>
                  <input
                    type="radio"
                    name="support"
                    defaultChecked={index === 0}
                    aria-label={title}
                    aria-describedby={"support-" + image}
                  />
                  <span>
                    {title}
                    <Icon name="down" />
                  </span>
                  <span className="h-answer" id={"support-" + image}>
                    <span>{description}</span>
                  </span>
                  <Image
                    src={"/" + image + ".webp"}
                    width={800}
                    height={800}
                    alt=""
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="h-frame h-section">
        <Reveal>
          <h2>How it works</h2>
          <ol className="h-process">
            {process.map(([title, description], index) => (
              <li key={title}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <HomeEnd />
    </div>
  );
}
