import Image from "next/image";
import {
  Actions,
  Hero,
  Portrait,
  Programs,
  Steps,
  Reviews,
  Close,
  FAQ,
  Pending,
} from "@/components/ui";
import { Status, Counter, Pause } from "@/components/client";
import { Icon } from "@/components/icon";
import { meta, goals, programs, programPath, pickFaq } from "./data";
import { config as site } from "@/site.config";
import content from "@/content/content.json";
export const metadata = meta("/", site.brand, site.positioning);
const phrases = [
  "lose weight",
  "balance hormones",
  "manage diabetes",
  "support fertility",
  "enjoy pregnancy",
  "lose weight",
];
export default function Home() {
  return (
    <>
      <Hero styleName="home">
        <div className="intro">
          <div className="copy">
            <Status />
            <h1
              className="a2"
              aria-label={
                "Personal nutrition to " + phrases.slice(0, -1).join(", ")
              }
            >
              Personal nutrition to
              <span className="rot" aria-hidden="true">
                <span>
                  {phrases.map((w, i) => (
                    <span key={i}>{w}</span>
                  ))}
                </span>
              </span>
            </h1>
            <p className="a3">
              Food you already cook, guided by clinical dietitians. No
              supplements. No crash diets. 100% online, from anywhere in the
              world.
            </p>
            <div className="a4">
              <Actions />
            </div>
          </div>
          <Portrait badges />
        </div>
        <div className="goals">
          <b>I want to</b>
          <div className="chips">
            {goals.map((g, i) => (
              <a className="chip" href={programPath(programs[i])} key={g}>
                {g}
              </a>
            ))}
          </div>
          <Pause />
        </div>
      </Hero>
      <div className="ribbon deep">
        {[0, 1].map((i) => (
          <div key={i} aria-hidden={i === 1} className="marquee">
            {site.ribbon.map((item) => (
              <span key={item}>
                <Icon name="star" size={15} />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
      <section className="sc">
        <div className="wrap">
          <h2>Choose your program</h2>
          <p className="lead">
            Start with your goal. Not sure? A free consultation will point you
            right.
          </p>
          <Programs />
        </div>
      </section>
      <section className="sc tint">
        <div className="wrap">
          <h2>Eat. Move. Track.</h2>
          <div className="cols">
            {site.eatMoveTrack.map(({ n, t, d }) => (
              <div className="card flex gap-4 items-center" key={t}>
                <span className="num">{n}</span>
                <div>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="sc">
        <div className="wrap">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 numbers">
            {site.numbers.map((n) => (
              <div className="card" key={n.label}>
                <span className="num">
                  {typeof n.value === "number" ? (
                    <Counter n={n.value} />
                  ) : (
                    n.value
                  )}
                  {n.suffix}
                </span>
                <p>{n.label}</p>
              </div>
            ))}
          </div>
          <Pending>Clients served</Pending>
        </div>
      </div>
      <section className="wrap sc compact" id="how">
        <h2>How it works</h2>
        <Steps />
      </section>
      <section className="wrap sc split meet">
        <Image
          src="/kitchen.webp"
          alt="Pavani holding a bowl of food"
          width={1060}
          height={795}
        />
        <div>
          <h2>Meet Pavani</h2>
          <p>
            I once weighed 102 kg and lost 39 kg with balanced food, regular
            exercise and sustainable habits. Today I help women and men lose
            weight and rebalance their health with plans built around real life.
          </p>
          <small>{site.resultsLine}</small>
          <a href="/about/" className="btn sec">
            Read my story <Icon name="arrow" />
          </a>
        </div>
      </section>
      <Reviews />
      <section className="wrap sc split faqPreview">
        <div>
          <h2>Questions people ask first</h2>
          <a href="/faq/" className="btn sec desktop">
            See all FAQs <Icon name="arrow" />
          </a>
        </div>
        <FAQ items={pickFaq(content.homeFaqPreview)} />
        <a href="/faq/" className="btn sec mobile">
          See all FAQs
        </a>
      </section>
      <Close />
    </>
  );
}
