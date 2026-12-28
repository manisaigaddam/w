import Image from "next/image";
import { HomeEnd } from "@/components/home-end";
import { HowItWorks } from "@/components/how-it-works";
import {
  ProgramsShowcase,
  type ProgramStage,
} from "@/components/programs-showcase";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { chat, meta, programPath, programs, request } from "./data";
import { config as site } from "@/site.config";

export const metadata = meta("/", site.brand, site.positioning);

const stageCopy: Record<
  string,
  {
    subtitle: string;
    duration: string;
    description: string;
    specs: [string, string][];
    image: string;
    imageAlt: string;
  }
> = {
  "weight-loss": {
    subtitle: "Fat loss & lasting habits",
    duration: "45 or 90 days",
    description:
      "Portioned home meals with zero supplements or crash rules, tailored for women and men.",
    specs: [
      ["Typical pace", "8–12 kg / 90 days (varies)"],
      ["Movement", "Mon–Fri live or recorded yoga"],
      ["Check-ins", "Weekly plan & photo updates"],
    ],
    image: "/programs/card-weight-loss.webp",
    imageAlt:
      "Coiled sage linen measuring tape beside an ivory linen journal, brass pen, and sunlit glass carafe of water on travertine",
  },
  "pcod-pcos": {
    subtitle: "PCOD / PCOS support",
    duration: "3 months",
    description:
      "Hormone-aware nutrition and calm routines for teens, adults, lean PCOD, and weight-related PCOD.",
    specs: [
      ["Focus", "Cycles, insulin, skin & hair"],
      ["Covers", "Irregular periods, cysts & more"],
      ["Check-ins", "Weekly, alongside your doctor"],
    ],
    image: "/programs/card-pcod.webp",
    imageAlt:
      "Three balanced smooth matte stones beside a ceramic vase with a single eucalyptus stem and sage ribbon in warm morning light",
  },
  thyroid: {
    subtitle: "Hypo, hyper & Hashimoto’s",
    duration: "3 months",
    description:
      "Personal nutrition for women and men supporting metabolism, steady energy, and weight balance.",
    specs: [
      ["Nutrients", "Iodine, selenium & iron focus"],
      ["Timing", "Planned around thyroid meds"],
      ["Reviews", "TSH, T3 & T4 report checks"],
    ],
    image: "/programs/card-thyroid.webp",
    imageAlt:
      "Minimalist matte cream-and-brass analog clock beside a sunlit glass of morning water on limestone against a pale sage wall",
  },
  diabetes: {
    subtitle: "Type 1, 2, pre-diabetes & GDM",
    duration: "3 months",
    description:
      "High-fiber familiar meals planned with carb counting — rice and roti stay on your plate.",
    specs: [
      ["Method", "Carbohydrate counting"],
      ["Tracking", "Post-meal blood sugar trends"],
      ["Safety", "Never changes medicines"],
    ],
    image: "/programs/card-diabetes.webp",
    imageAlt:
      "Clear glass water carafe beside a sage-and-cream ceramic tumbler, blank muted-forest linen logbook with brass pen, and olive sprig on warm travertine",
  },
};

const featuredSlugs = ["weight-loss", "pcod-pcos", "thyroid", "diabetes"];
const featuredStages: ProgramStage[] = featuredSlugs
  .map((slug) => programs.find((p) => p.slug === slug))
  .filter((p): p is (typeof programs)[number] => Boolean(p))
  .map((p) => ({
    slug: p.slug,
    href: programPath(p),
    whatsappHref: chat(p),
    name: p.name,
    subtitle: stageCopy[p.slug].subtitle,
    duration: stageCopy[p.slug].duration,
    description: stageCopy[p.slug].description,
    specs: stageCopy[p.slug].specs,
    image: stageCopy[p.slug].image,
    imageAlt: stageCopy[p.slug].imageAlt,
  }));

const approachPillars = [
  {
    key: "personalised",
    title: "Personalised",
    description:
      "Every plan adapts to your body, routine, preferences, and everyday home meals.",
  },
  {
    key: "clinical",
    title: "Clinical expertise",
    description:
      "Guided by qualified M.Sc. dietitians following Indian Dietetic Association standards.",
  },
  {
    key: "natural",
    title: "All-natural care",
    description:
      "Zero weight-loss pills, powders, or crash diets — just balanced food you can enjoy.",
  },
  {
    key: "support",
    title: "Ongoing support",
    description:
      "Live or recorded home yoga paired with weekly reviews and WhatsApp guidance.",
  },
] as const;

function ApproachIcon({
  kind,
}: {
  kind: (typeof approachPillars)[number]["key"];
}) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "personalised" && (
        <>
          <circle cx="9" cy="7" r="4" />
          <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
          <path d="m16 11 2 2 4-4" />
        </>
      )}
      {kind === "clinical" && (
        <>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {kind === "natural" && (
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      )}
      {kind === "support" && (
        <>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
        </>
      )}
    </svg>
  );
}

const process = [
  {
    title: "Tell us your goal",
    description:
      "Free 10–15 min intro call to compare programs, understand fees, and pick the right track.",
    meta: "Free intro call · 10–15 min",
  },
  {
    title: "Meet your dietitian",
    description:
      "One-on-one video consultation covering health history, daily routine, and food preferences.",
    meta: "1-on-1 video consultation",
  },
  {
    title: "Start your plan",
    description:
      "Walk through your custom meals, portions, grocery guidance, and movement schedule together.",
    meta: "Home food · Live or recorded yoga",
  },
  {
    title: "Review together",
    description:
      "Weekly check-ins and updated plans (every 15 days for Pregnancy Care) with WhatsApp feedback.",
    meta: "Weekly plan updates · WhatsApp",
  },
];

export default function Home() {
  return (
    <div className="h-home">
      <section className="h-hero-stage" aria-labelledby="hero-title">
        <div className="h-hero-bg" aria-hidden="true">
          <Image
            src="/hero-nutrition.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="h-hero-bg-img"
          />
          <span className="h-hero-scrim" />
        </div>
        <div className="h-frame h-hero-inner">
          <div className="h-hero-copy">
            <h1 id="hero-title">Feel more like yourself again.</h1>
            <p>
              Personalised nutrition and daily movement from clinical
              dietitians. Real home food, no supplements, 100% online.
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
        </div>
      </section>

      <section id="about" className="h-about" aria-labelledby="about-title">
        <Reveal className="h-frame">
          <div className="h-about-top">
            <div className="h-about-copy">
              <span className="h-kicker">About Heal2Fit</span>
              <h2 id="about-title">Good health starts in your own kitchen.</h2>
              <p className="h-about-lead">
                Heal2Fit is an online clinical nutrition practice founded by
                Dietitian Pavani (M.Sc. Food &amp; Nutrition). After
                transforming her own health from 102 kg to 63 kg through
                balanced everyday meals, she built a dedicated team to help
                women and men build lasting habits — without pills or crash
                diets.
              </p>
              <a href="/about/" className="h-cta h-about-cta">
                Learn more about us <Icon name="arrow" size={16} />
              </a>
            </div>

            <figure className="h-about-visual">
              <div className="h-about-card">
                <Image
                  src="/pavani-seated.webp"
                  width={900}
                  height={1125}
                  alt="Dietitian Pavani, founder of Heal2Fit, seated in an emerald armchair"
                  sizes="(max-width: 899px) 360px, 430px"
                />
                <div className="h-about-exp" aria-label="15 plus years of clinical experience">
                  <strong>15+ years</strong>
                  <span>Clinical experience</span>
                </div>
              </div>
              <figcaption>
                Dietitian Pavani · Founder &amp; Lead Dietitian
              </figcaption>
            </figure>
          </div>

          <ul className="h-about-grid" aria-label="Why Heal2Fit">
            {approachPillars.map((pillar) => (
              <li key={pillar.key} className="h-about-pillar">
                <span className="h-about-pillar-icon" aria-hidden="true">
                  <ApproachIcon kind={pillar.key} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="programs" className="h-frame h-section">
        <Reveal>
          <div className="h-title">
            <div>
              <span className="h-kicker">Programs</span>
              <h2>Find your program</h2>
            </div>
            <a href="/programs/" className="h-link">
              View all 6 programs <Icon name="arrow" />
            </a>
          </div>
          <ProgramsShowcase items={featuredStages} />
        </Reveal>
      </section>

      <section id="how" className="h-frame h-section">
        <HowItWorks steps={process} />
      </section>

      <HomeEnd />
    </div>
  );
}
