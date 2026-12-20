import { Hero, Programs, Close, Steps } from "@/components/ui";
import { meta } from "../data";
import { config as site } from "@/site.config";
export const metadata = meta(
  "/programs/",
  "Online nutrition programs | Heal2Fit",
  site.positioning,
);
export default function Overview() {
  return (
    <>
      <Hero>
        <h1>Choose your program</h1>
        <p>
          Start with your goal. Not sure? A free consultation will point you
          right.
        </p>
      </Hero>
      <section className="sc wrap">
        <Programs overview />
      </section>
      <section className="sc tint">
        <div className="wrap">
          <h2>How it works</h2>
          <Steps />
        </div>
      </section>
      <Close />
    </>
  );
}
