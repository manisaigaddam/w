# Heal2Fit with Dietitian Pavani

An independent static website built from the claudework design pack. The local preview includes client material and draft copy. Keep this repository and preview private until clearance.

## Local review

On the original Windows workstation, double-click Preview-Heal2Fit.cmd to open the existing export on a free local port. Keep the terminal open while using it.

Use Node.js 22.14 or a compatible newer release, npm and Google Chrome.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

On this workstation the packages and local settings are already in place. The development server uses http://localhost:3000. Stop any preview server on that port before starting development.

For the static version, run `npm run build`, then `npm test` and `npm run preview`. Open http://localhost:3000. The preview command binds only to the local computer. Opening exported HTML directly from disk will break root-relative assets.

## Project map

- `app/` contains the App Router pages, metadata, fonts and CSS. The six program pages use `programs/[slug]/page.tsx`.
- `components/` contains the common navigation, enquiry actions, FAQ, 45/90-day comparison, motion controls and media galleries.
- `content/content.json` holds program copy, FAQs, people, business details and messages. The build pack’s corrupted separator characters were repaired. Unconfirmed medical and service details were removed or withheld. The pregnancy FAQ skips the general weight-loss question.
- `content/clients.json` and `content/photos/` hold private first-name review excerpts and anonymised comparison graphics. Only include material cleared for the intended use. Keep each numeric photo filename aligned with its zero-based story index.
- `site.config.ts` centralises contact settings and public integration options. `scripts/media.mjs` stages or removes the numbered public images during a build.
- `app/utilities.css` is the compiled Tailwind 3.4.17 utility layer. It is checked in for offline builds. Run `npm run styles` to regenerate it after changing utility class names. That command needs the npm registry or an existing cached CLI.
- `tests/check.mjs` serves the export on an ephemeral loopback port and checks it in headless Chrome at 320, 375, 768 and 1280 pixels.
- `out/` is the only folder to publish. Never publish the repository root or a local review export.

## Content and image handling

The homepage uses two AI-assisted edits of the supplied studio photos DSC00211 and DSC00219. The consultation room and kitchen backgrounds are illustrative. Confirm likeness and usage with Pavani. The four team portraits use original photographs with consistent CSS crops and grading. The two trainer cards use initials because no reliable filename-to-person mapping was supplied.

The review cards use short excerpts of the messages in the Mounika, Bindhu Gannamaneni, Radhika Devella and Koushik folders. Names follow the message text. Chat screenshots, reports and meeting details are excluded. The comparison graphics retain the original masking, figures and body proportions. WebP conversion reduces file size. The client named Pavani in the gallery is not identified as the founder.

## Enquiries

With no endpoint, the validated form prepares an email draft. The visitor opens their email app and sends it. This flow never claims receipt. WhatsApp and both phone links work independently.

For automatic delivery, supply `NEXT_PUBLIC_FORM_ENDPOINT` with a public HTTPS endpoint supporting cross-origin JSON POST from the site. It receives fullName, phone, email, program and message. Return a 2xx response on acceptance. A network failure, timeout, non-2xx status or JSON rejection preserves the form and offers call and WhatsApp actions. Apply server-side validation and spam controls at the receiving service. No secrets belong in the browser. Optional settings are `NEXT_PUBLIC_GOOGLE_FORM_URL` and `NEXT_PUBLIC_GA_ID`. Leave analytics empty until the owner has reviewed the collection of program and event data.

The normal test covers email mode. To test automatic submission locally, build with `NEXT_PUBLIC_FORM_ENDPOINT=/test-enquiry` and run tests with `MOCK=1`. The browser intercepts that path locally. Rebuild with the intended settings afterwards.

## Before public release

1. Set the production origin in `NEXT_PUBLIC_SITE_URL` and configure the form. Verify actual receipt with the practice. The default localhost build discourages indexing.
2. Disable `PREVIEW_MEDIA`, `SHOW_PLACEHOLDERS` and `SHOW_DRAFTS`. Obtain written permission for each review and transformation before enabling `CONSENT_CONFIRMED`. Remove any unapproved entries first.
3. Have Pavani review timelines and health copy. Change each approved expectOverTime.status to APPROVED. Draft timelines stay hidden by default. Confirm trainer photos, certificates, missing years and social links. Supply the legally reviewed Privacy and Terms text, then remove the draft banners and noindex on those pages.
4. Set `OFFLINE_FONTS=false` on a connected build machine for next/font/google Playfair Display and DM Sans. The offline build uses local Lora and DM Sans.
5. Run a fresh build with the final settings. Check the final domain, mobile layouts, real form receipt, accessibility and Lighthouse before launch.

## Hosting

For Vercel or Netlify use a static build with `npm run build` and output directory `out`. For Hostinger copy the contents of `out` into the domain web root. Preserve subdirectories, the _next folder and the 404.html error page. Serve directory index files and configure unknown paths to use 404.html with status 404.
