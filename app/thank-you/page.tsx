import { Steps } from "@/components/ui";
import { Icon } from "@/components/icon";
import { meta, chat, thankYou } from "../data";
import { config as site } from "@/site.config";
export const metadata = {
  ...meta("/thank-you/", "Thank you | Heal2Fit", site.callbackPromise),
  robots: { index: false },
};
export default function Thanks() {
  return (
    <section className="wrap sc thanks">
      <div className="badge">
        <Icon name="check" size={40} />
      </div>
      <h1>{thankYou.h1}</h1>
      <p>{site.callbackPromise}</p>
      <Steps list={thankYou.steps} />
      <div className="flex justify-center gap-3 flex-wrap">
        <a href="/faq/" className="btn pri">
          Read the FAQ
        </a>
        <a className="btn sec" href={chat()}>
          Chat on WhatsApp
        </a>
        <a className="btn sec" href="/">
          Back to Home
        </a>
      </div>
    </section>
  );
}
