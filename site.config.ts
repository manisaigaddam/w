import content from "./content/content.json";
export const config = {
  ...content.site,
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    "",
  ),
  endpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "",
  googleForm: process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || "",
  analytics: process.env.NEXT_PUBLIC_GA_ID || "",
  social: {
    YouTube: process.env.NEXT_PUBLIC_YOUTUBE_URL,
    Facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL,
  },
  placeholders: process.env.SHOW_PLACEHOLDERS === "true",
  media:
    process.env.PREVIEW_MEDIA === "true" ||
    process.env.CONSENT_CONFIRMED === "true",
};
