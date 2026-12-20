import { config } from "@/site.config";
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      disallow: config.url.includes("localhost") ? "/" : "/thank-you/",
    },
    sitemap: config.url + "/sitemap.xml",
  };
}
