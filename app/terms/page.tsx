import { meta } from "../data";
import { config as site } from "@/site.config";
const name = "Terms and refund policy";
export const metadata = {
  ...meta("/terms/", name + " | Heal2Fit", name + " · " + site.brand),
  robots: { index: false },
};
export default function Legal() {
  return (
    <section className="wrap sc">
      <h1>{name}</h1>
      <p className="pending">[Legal text to be supplied and reviewed]</p>
      <h2 id="refund">Refund policy</h2>
      <p>{site.refundLine}</p>
      <a className="btn sec" href="/contact/">
        Contact
      </a>
    </section>
  );
}
