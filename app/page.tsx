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
      "Calm sunlit sage consultation corner with two cream chairs, a glass water carafe, and quiet botanical light",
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
    key: "clinical",
    title: "Clinical dietitians",
    description:
      "Condition cases are handled by M.Sc. Food & Nutrition dietitians following IDA guidelines.",
  },
  {
    key: "kitchen",
    title: "Home-cooked food",
    description:
      "Portioned around your everyday kitchen — rice, roti, and family dishes stay on the plate.",
  },
  {
    key: "natural",
    title: "Zero supplements",
    description:
      "No weight-loss pills, powders, or crash rules. Prescribed medicines stay with your doctor.",
  },
  {
    key: "support",
    title: "Built to last",
    description:
      "Live or recorded home yoga and workouts, shaped into habits you can keep past 90 days.",
  },
] as const;

const aboutCredentials = [
  ["15+ years", "Clinical practice"],
  ["M.Sc.", "Food & Nutrition"],
  ["IDA guidelines", "Evidence-based care"],
] as const;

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
            src="/hero-studio.webp"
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
              <h2 id="about-title">Led by Dietitian Pavani.</h2>
              <p className="h-about-lead">
                Our M.Sc. Food &amp; Nutrition team supports weight loss,
                PCOD/PCOS, thyroid, diabetes, fertility, and pregnancy — 100%
                online, alongside your doctor.
              </p>
              <p className="h-about-story">
                After losing 39 kg herself (102 to 63 kg) with regular home
                food, Pavani built Heal2Fit around steady habits you can
                actually live with. Results vary from person to person.
              </p>
              <dl
                className="h-about-creds"
                aria-label="Qualifications and experience"
              >
                {aboutCredentials.map(([value, label]) => (
                  <div key={value}>
                    <dt>{value}</dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
              <a href="/about/" className="h-cta h-about-cta">
                Meet Pavani &amp; the team <Icon name="arrow" size={16} />
              </a>
            </div>

            <figure className="h-about-visual">
              <div className="h-about-arch">
                <div className="h-about-frame">
                  <Image
                    src="/pavani-seated.webp"
                    width={900}
                    height={1125}
                    alt="Dietitian Pavani, founder of Heal2Fit, seated in an emerald armchair"
                    sizes="(max-width: 899px) 340px, 420px"
                  />
                </div>
              </div>
              <figcaption>
                Founder &amp; Lead Dietitian · Hyderabad, Telangana
              </figcaption>
            </figure>
          </div>

          <ul className="h-about-ledger" aria-label="Why Heal2Fit">
            {approachPillars.map((pillar) => (
              <li key={pillar.key} className="h-about-pillar">
                <span className="h-about-rule" aria-hidden="true" />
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
