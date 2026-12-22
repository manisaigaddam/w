import Image from "next/image";
import { chat, pickFaq, request } from "@/app/data";
import { config as site } from "@/site.config";
import content from "@/content/content.json";
import clients from "@/content/clients.json";
import { FAQ } from "./ui";
import { Icon } from "./icon";
import { Reveal } from "./reveal";
import { StoryRail } from "./story-rail";

function Stories() {
  if (!site.media) return null;
  const days = clients.storyProgram.days;
  const duration = days === 90 ? "3 months" : days + " days";
  const photos = clients.stories.map(([name, start, end], id) => (
    <figure key={"photo-" + id} className="h-comparison">
      <div className="h-pair" data-pair={id}>
        {["Before", "After"].map((label, i) => (
          <div key={label} className="h-photo">
            <Image
              src={"/stories/" + id + "-" + label.toLowerCase() + ".webp"}
              alt={name + " " + label.toLowerCase() + " the program"}
              draggable={false}
              width={320}
              height={560}
            />
            <span>
              {label} <strong>{i === 0 ? start : end} kg</strong>
            </span>
          </div>
        ))}
      </div>
      <figcaption>
        {name}
        <small>
          {Number(start) - Number(end)} kg lost in {duration}
        </small>
      </figcaption>
    </figure>
  ));
  const cards = [...photos];
  // Reviews with a photo ID belong to clients already shown above.
  const quotes = clients.reviews.filter((row) => !row[3]);
  quotes.forEach(([name, quote, detail], i) => {
    const position =
      Math.floor(((i + 0.5) * photos.length) / quotes.length) + i;
    cards.splice(
      position,
      0,
      <blockquote className="h-review" key={"quote-" + name}>
        <div>
          <svg
            aria-hidden="true"
            viewBox="0 0 50 36"
            fill="currentColor"
            width="50"
            height="36"
          >
            <path d="M20 0C7 5 0 13 0 25a10 10 0 1 0 10-10C12 10 15 7 22 4ZM47 0C34 5 27 13 27 25a10 10 0 1 0 10-10C39 10 42 7 49 4Z" />
          </svg>
          <p>{quote}</p>
        </div>
        <cite>
          {name}
          <small>{detail}</small>
        </cite>
      </blockquote>,
    );
  });
  return (
    <section
      id="reviews"
      className="h-section h-stories"
      aria-labelledby="story-title"
    >
      <div className="h-frame">
        <div className="h-story-heading">
          <h2 id="story-title">Lasting change, in their words</h2>
          <p>
            Stories from everyday people who built healthier habits with our
            dietitians.
          </p>
        </div>
        <StoryRail>{cards}</StoryRail>
      </div>
    </section>
  );
}

export function HomeEnd() {
  return (
    <>
      <section className="h-founder">
        <Reveal className="h-frame">
          <div>
            <h2>Meet Dietitian Pavani</h2>
            <p>
              With a master’s degree in Food &amp; Nutrition and over 15 years
              of clinical experience, Pavani leads the team at Heal2Fit.
            </p>
            <p>
              Her work focuses on weight management, PCOS, thyroid health and
              diabetes.
            </p>
            <a className="h-link" href="/about/">
              Meet Pavani and the team <Icon name="arrow" />
            </a>
          </div>
          <Image
            src="/pavani.webp"
            width={960}
            height={1200}
            alt="Pavani, founder of Heal2Fit"
          />
        </Reveal>
      </section>
      <Stories />
      <section className="h-frame h-section" id="questions">
        <Reveal className="h-faq">
          <div>
            <h2>Before you join</h2>
            <a className="h-link" href="/faq/">
              View all FAQs <Icon name="arrow" />
            </a>
          </div>
          <FAQ items={pickFaq(content.homeFaqPreview)} />
        </Reveal>
      </section>
      <section className="h-invite">
        <Reveal className="h-frame h-section">
          <h2>
            Let’s talk about
            <br />
            your health.
          </h2>
          <div>
            <p>
              Tell us about your goals on a free 10–15 minute call. We’ll help
              you choose a program and explain the fees before you decide.
            </p>
            <div className="h-buttons">
              <a href={request()} className="h-cta">
                Free Consultation
              </a>
              <a
                href={chat()}
                className="h-cta outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="chat" /> WhatsApp Us
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
