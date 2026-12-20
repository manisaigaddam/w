import data from "@/content/content.json";
import { config } from "@/site.config";
import type { Metadata } from "next";
export const { programs, about, team, thankYou, generalFaq } = data;
export type Program = (typeof programs)[number];
export const faqs = generalFaq.flatMap((group) => group.items);
export const goals = [
  "Lose weight",
  "PCOD / PCOS",
  "Thyroid",
  "Blood sugar",
  "Fertility",
  "Pregnancy",
];
export const programPath = (p: Program) => "/programs/" + p.slug + "/";
export const chat = (p?: Program) =>
  "https://wa.me/" +
  config.whatsapp.number +
  "?text=" +
  encodeURIComponent(p?.whatsappMessage || data.whatsapp.default);
export const request = (p?: Program) =>
  "/contact/" + (p ? "?program=" + p.slug : "") + "#consultation";
export function meta(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: config.brand,
      type: "website",
      images: [
        { url: "/pavani.webp", width: 960, height: 1200, alt: config.founder },
      ],
    },
  };
}
export function pickFaq(qs: string[]) {
  return qs.map((q) => faqs.find((f) => f.q === q)!).filter(Boolean);
}
