import Image from "next/image";
import { chat, pickFaq, request } from "@/app/data";
import { config as site } from "@/site.config";
import content from "@/content/content.json";
import clients from "@/content/clients.json";
import { FaqSection } from "./faq-accordion";
import { CtaStatusPill } from "./cta-status-pill";
import { Icon } from "./icon";
import { Reveal } from "./reveal";
import { TestimonialsCarousel } from "./testimonials-carousel";

function Stories() {
  if (!site.media) return null;
  return (
    <section
      id="reviews"
      className="h-section h-stories"
      aria-labelledby="story-title"
    >
      <div className="h-frame">
        <TestimonialsCarousel
          items={clients.homeReviews}
          title="Real words. Real change."
          caption="Short notes sent to our dietitians after weeks of simple home meals."
        />
      </div>
    </section>
  );
}

export function HomeEnd() {
  return (
    <>
      <Stories />
      <section className="h-frame h-section" id="questions">
        <FaqSection
          items={pickFaq(content.homeFaqPreview)}
          title="Questions people ask first"
          caption="Everything you might be wondering before you book a free call."
          linkLabel="View all FAQs"
          linkHref="/faq/"
        />
      </section>
      <section className="h-frame h-invite-section">
        <Reveal className="h-invite-card">
          <div className="h-invite-main">
            <h2>Let’s talk about your health.</h2>
            <p>
              Tell us about your goals on a free 10–15 minute call. We’ll help
              you choose a program and explain the fees before you decide.
            </p>
            <div className="h-buttons">
              <a href={request()} className="h-cta">
                Free Consultation <Icon name="arrow" size={17} />
              </a>
              <a
                href={chat()}
                className="h-cta outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="chat" size={18} /> WhatsApp Us
              </a>
            </div>
          </div>
          <div className="h-invite-photo">
            <Image
              src="/cta-consult.webp"
              width={960}
              height={1200}
              alt="Sunlit consultation desk with warm herbal tea, fresh oranges, a plant, and an open journal"
              sizes="(max-width: 740px) 100vw, 420px"
            />
            <CtaStatusPill />
          </div>
        </Reveal>
      </section>
    </>
  );
}
