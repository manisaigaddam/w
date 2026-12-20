import { Hero, FAQ, Close } from "@/components/ui";
import { meta, generalFaq } from "../data";
const sub =
  "Short answers to what people ask us first. Program questions are on each program page.";
export const metadata = meta(
  "/faq/",
  "Frequently asked questions | Heal2Fit",
  sub,
);
const slug = (s: string) => s.toLowerCase().replaceAll(" ", "-");
export default function Questions() {
  return (
    <>
      <Hero>
        <h1>Clear answers before you enquire.</h1>
        <p>{sub}</p>
      </Hero>
      <nav aria-label="FAQ sections" className="topics">
        <div className="wrap chips">
          {generalFaq.map(({ group }) => (
            <a key={group} href={"#" + slug(group)} className="chip">
              {group}
            </a>
          ))}
        </div>
      </nav>
      <div className="wrap sc groups">
        {generalFaq.map(({ group, items }) => (
          <section key={group} id={slug(group)} className="split">
            <h2>{group}</h2>
            <FAQ items={items} />
          </section>
        ))}
      </div>
      <Close title="Still have a question?" />
    </>
  );
}
