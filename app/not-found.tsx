import { Hero } from "@/components/ui";
export const metadata = { title: "Page not found | Heal2Fit" };
export default function Missing() {
  return (
    <Hero>
      <h1>Page not found</h1>
      <p>404</p>
      <a href="/" className="btn pri">
        Back to Home
      </a>
    </Hero>
  );
}
