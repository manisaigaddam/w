import { Hero, Pending } from "@/components/ui";
import { Icon } from "@/components/icon";
import { Status } from "@/components/client";
import { meta, chat } from "../data";
import { config as site } from "@/site.config";
import Form from "./form";
export const metadata = meta(
  "/contact/",
  "Request a free consultation | Heal2Fit",
  site.callbackPromise,
);
const methods = [
  ["chat", "WhatsApp", site.phones[0], chat()],
  ...site.phones.map((n, i) => [
    "call",
    "Call",
    n,
    "tel:" + site.phonesE164[i],
  ]),
  ["mail", "Email", site.email, "mailto:" + site.email],
];
export default function Contact() {
  return (
    <>
      <Hero>
        <Status />
        <h1>Talk to us. Your first consultation is free.</h1>
        <p>{site.callbackPromise}</p>
        <a href="#consultation" className="btn pri">
          Free Consultation <Icon name="down" />
        </a>
      </Hero>
      <section className="wrap sc contacts">
        {methods.map(([icon, label, text, href]) => (
          <a
            className="card lift"
            href={href}
            key={href}
            target={icon === "chat" ? "_blank" : undefined}
            rel={icon === "chat" ? "noopener noreferrer" : undefined}
          >
            <span className="tile">
              <Icon name={icon} />
            </span>
            <div>
              <b>{label}</b>
              <p>{text}</p>
            </div>
          </a>
        ))}
      </section>
      <section className="tint sc" id="consultation">
        <div className="wrap split contactForm">
          <Form />
          <aside className="card">
            <b>Hours</b>
            <p>{site.hours.label}</p>
            <b>Location</b>
            <p>{site.location} · Programs are 100% online</p>
            <b>Languages</b>
            <p>English, Telugu, Hindi</p>
            <Pending>Social links</Pending>
          </aside>
        </div>
      </section>
    </>
  );
}
