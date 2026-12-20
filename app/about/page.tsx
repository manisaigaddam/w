import Image from "next/image";
import { Hero, Portrait, Close, Pending, Actions } from "@/components/ui";
import { Icon } from "@/components/icon";
import { about, team, meta } from "../data";
import { config as site } from "@/site.config";
export const metadata = meta(
  "/about/",
  "Meet Dietitian Pavani and the team | Heal2Fit",
  about.sub,
);
const photos = ["founder", "spoorthi", "sowmya", "chandana"];
export default function About() {
  return (
    <>
      <Hero styleName="about">
        <div className="intro">
          <div>
            <h1>{about.h1}</h1>
            <p>{about.sub}</p>
            <Actions />
          </div>
          <Portrait />
        </div>
      </Hero>
      <section className="wrap sc split story">
        <div>
          <h2>My story</h2>
          {about.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <small>{site.resultsLine}</small>
          <Pending>Before and now photos · founded year</Pending>
        </div>
        <div className="card tint">
          <h2>How I help</h2>
          <p>{about.howIHelp}</p>
        </div>
      </section>
      <section className="tint sc">
        <div className="wrap">
          <h2>Why Heal2Fit</h2>
          <div className="pairs">
            {about.why.map(({ t, d }, i) => (
              <div className="card" key={t}>
                <div className="flex items-center gap-3">
                  <Icon name={["check", "pg", "leaf", "chat"][i]} />
                  <b>{t}</b>
                </div>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap sc">
        <h2>Our team</h2>
        <div className="team grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-[18px]">
          {team.map(({ name, role, years }, i) => (
            <article className="card" key={name}>
              {photos[i] ? (
                <Image
                  alt={name}
                  src={"/" + photos[i] + ".webp"}
                  width={580}
                  height={580}
                />
              ) : (
                <div className="initials" aria-hidden="true">
                  {name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                  <Pending>Photo</Pending>
                </div>
              )}
              <b>{name}</b>
              <p>{role}</p>
              {years.startsWith("[") ? (
                <Pending>Experience</Pending>
              ) : (
                <small>{years}</small>
              )}
            </article>
          ))}
        </div>
        <Pending>Certificates</Pending>
      </section>
      <Close />
    </>
  );
}
