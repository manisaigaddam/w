import { notFound } from "next/navigation";
import {
  Hero,
  Programs,
  Close,
  Steps,
  FAQ,
  Reviews,
  Actions,
  Pending,
} from "@/components/ui";
import { Plan } from "@/components/plan";
import { Icon } from "@/components/icon";
import { programs, programPath, meta, pickFaq } from "@/app/data";
import content from "@/content/content.json";
const { pinnedFaqOnProgramPages } = content;
import { config as site } from "@/site.config";
export const dynamicParams = false;
export const generateStaticParams = () =>
  programs.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
async function load({ params }: Props) {
  const { slug } = await params;
  return programs.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await load(props);
  return meta(programPath(p), p.seo.title, p.seo.description);
}
function Checks({ items }: { items: string[] }) {
  return (
    <ul className="checks">
      {items.map((text) =>
        text.includes("[CONFIRM") ? (
          <li hidden={!site.placeholders} key={text}>
            <Pending>{text}</Pending>
          </li>
        ) : (
          <li key={text}>
            <Icon name="check" />
            {text}
          </li>
        ),
      )}
    </ul>
  );
}
export default async function ProgramPage(props: Props) {
  const p = await load(props),
    preg = p.slug === "pregnancy";
  const pinned = pickFaq(
    pinnedFaqOnProgramPages.filter((q) => !preg || !q.includes("weight")),
  );
  const questions = [
    ...p.faq.filter(
      (f) =>
        !pinned.some((pin) => pin.q === f.q) && f.q !== "What does it cost?",
    ),
    ...pinned,
  ];
  const audience = preg
    ? "Pregnant women"
    : p.slug === "pcod-pcos"
      ? "Women and girls"
      : p.slug === "fertility"
        ? "Women, men and couples"
        : "Women and men";
  return (
    <>
      <Hero styleName="programHero">
        <div className="crumb">
          <a href="/programs/">Programs</a> / {p.name}
        </div>
        <div className="split">
          <div>
            <h1>{p.hero.h1}</h1>
            <p>{p.hero.sub}</p>
          </div>
          <div className="glass">
            {p.variants && (
              <div className="result">
                <strong>8–12</strong> kg typical in our 3-month program. Results
                vary.
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {[
                p.duration,
                audience,
                "100% online",
                ...(!preg ? ["No supplements"] : []),
              ].map((s) => (
                <span className="pill" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <Actions p={p} />
          </div>
        </div>
      </Hero>
      <Plan
        program={p}
        placeholders={site.placeholders}
        showDraft={
          !p.expectOverTime.status.startsWith("DRAFT") ||
          process.env.SHOW_DRAFTS === "true" ||
          site.placeholders
        }
      >
        <section className="wrap sc who">
          <h2>Who it is for</h2>
          <Checks items={p.whoItsFor} />
        </section>
        <section className="sc tint">
          <div className="wrap">
            <h2>What you get</h2>
            <Checks items={p.whatYouGet} />
            <p>
              Every program also includes food-photo review,{" "}
              {preg ? "plan updates every 15 days" : "weekly plan updates"}, and
              WhatsApp and video support during your program.
            </p>
          </div>
        </section>
      </Plan>
      <section className="wrap sc">
        <h2>How it works</h2>
        <Steps pregnancy={preg} />
      </section>
      {p.showTransformations && <Reviews photos />}
      <Reviews />
      <section className="sc wrap split faqPreview">
        <div>
          <h2>{p.name} FAQ</h2>
          <a className="btn sec" href="/faq/">
            More questions? See all FAQs
          </a>
        </div>
        <FAQ items={questions} />
      </section>
      <aside className="wrap card tint doctor">
        <Icon name="check" size={26} />
        {site.doctorLine}
      </aside>
      <section className="wrap sc">
        <h2>Other programs</h2>
        <Programs except={p} />
      </section>
      <Close p={p} />
    </>
  );
}
