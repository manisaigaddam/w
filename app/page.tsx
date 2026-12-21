import Image from "next/image";
import { HomeEnd } from "@/components/home-end";
import { Icon } from "@/components/icon";
import { meta, programPath, programs, request } from "./data";
import { config as site } from "@/site.config";

export const metadata = meta("/", site.brand, site.positioning);

const goals: Record<string, [string, string]> = {
  "weight-loss": [
    "Weight loss",
    "Work out portions for the meals you enjoy and build a routine you can keep.",
  ],
  "pcod-pcos": [
    "PCOD & PCOS",
    "Plan meals and movement around your symptoms, cycle and daily routine.",
  ],
  thyroid: [
    "Thyroid health",
    "Fit meals around your schedule and prescribed thyroid medication.",
  ],
  diabetes: [
    "Diabetes care",
    "Learn how to plan carbohydrates and portions with your blood sugar readings in mind.",
  ],
  fertility: [
    "Fertility",
    "Prepare for pregnancy with nutrition guidance tailored to your cycle.",
  ],
  pregnancy: [
    "Pregnancy",
    "Adapt your meals to cravings and changing needs through each trimester.",
  ],
};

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
  return (
    <div className="h-home">
      <section className="h-cover">
        <Image src="/daybreak.webp" width={1935} height={812} alt="" priority />
        <div className="h-frame">
          <h1>
            Feel more like
            <br />
            yourself again.
          </h1>
          <p>
            Personalised online nutrition and wellness programs led by
            Heal2Fit’s clinical dietitians.
          </p>
          <div className="h-buttons">
            <a className="h-cta" href="#programs">
              Explore Programs <Icon name="down" size={17} />
            </a>
            <a className="h-link" href={request()}>
              Free Consultation <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      </section>
      <section id="programs" className="h-frame h-section">
        <div className="h-title">
          <h2>Find your program</h2>
          <a href="/programs/" className="h-link">
            All programs <Icon name="arrow" />
          </a>
        </div>
        <div className="h-programs">
          {programs.map((p) => {
            const [title, description] = goals[p.slug];
            return (
              <a
                href={programPath(p)}
                data-program={p.slug}
                key={p.slug}
                aria-label={title + " – " + p.name}
              >
                <div>
                  <Image
                    src={"/programs/" + p.slug + ".webp"}
                    width={512}
                    height={512}
                    alt=""
                  />
                </div>
                <h3>
                  {title} <Icon name="arrow" size={23} />
                </h3>
                <p>{description}</p>
                <span>{p.duration}</span>
              </a>
            );
          })}
        </div>
      </section>
      <section className="h-why" id="why">
        <div className="h-frame h-section">
          <div className="h-options">
            <h2>Why Heal2Fit?</h2>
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
      </section>
      <section id="how" className="h-frame h-section">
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
      </section>
      <HomeEnd />
    </div>
  );
}
