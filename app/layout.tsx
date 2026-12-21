import { body, heading } from "site-fonts";
import { config as site } from "@/site.config";
import { Navigation } from "@/components/client";
import { Footer, Logo } from "@/components/ui";
import "./tokens.css";
import "./utilities.css";
import "./globals.css";
export const metadata = {
  icons: { icon: "/logo.webp" },
  metadataBase: new URL(site.url),
  title: site.brand,
  description: site.positioning,
  robots: site.url.includes("localhost")
    ? { index: false, follow: false }
    : undefined,
};
const theme =
  "(function(){var v;try{v=localStorage.getItem('theme')}catch{}document.documentElement.dataset.theme=v||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})()";
const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.brand,
  url: site.url,
  telephone: site.phonesE164,
  email: site.email,
  areaServed: "Worldwide",
  logo: site.url + "/heal2fit-logo.png",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const id = site.analytics;
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={body.variable + " " + heading.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {/^G-[A-Z0-9]+$/.test(id) && (
          <>
            <script
              async
              src={"https://www.googletagmanager.com/gtag/js?id=" + id}
            />
            <script
              dangerouslySetInnerHTML={{
                __html:
                  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','" +
                  id +
                  "')",
              }}
            />
          </>
        )}
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Navigation logo={<Logo onDark />} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
