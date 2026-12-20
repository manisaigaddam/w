import { config } from "@/site.config";
import { programs, programPath } from "./data";
export const dynamic = "force-static";
export default function sitemap() {
  return [
    "/",
    "/about/",
    "/programs/",
    ...programs.map(programPath),
    "/faq/",
    "/contact/",
    "/terms/",
    "/privacy/",
  ].map((path) => ({ url: config.url + path }));
}
