import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./tokens.css";
import "./components.css";
import "./site.css";
import { ActionBar } from "@/components/ActionBar";
import { AgeGate } from "@/components/AgeGate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { NoticeBanner } from "@/components/NoticeBanner";
import { ReviewBar } from "@/components/ReviewBar";
import { site } from "@/content/site";
import { breweryLd } from "@/lib/seo";
import { metadataOrigin } from "@/lib/site-origin";

// Share images and canonical links: the brewery's address once live, the host's address while this is a draft.
const origin = metadataOrigin({
  siteUrl: site.url,
  indexable: site.indexable,
  vercelEnv: process.env.VERCEL_ENV,
  productionHost: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  deploymentHost: process.env.VERCEL_URL,
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: `${site.fullName} | Atascadero, CA`, template: `%s | ${site.name}` },
  description: site.description,
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

// "only light" tells the browser and dark-mode tools that these colors are final.
export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "only light" };

// Runs before the page paints: a visitor who already said they are of age never sees the gate flash.
const rememberAge = `try{var t=Number(localStorage.getItem("cm-age-ok"));if(t&&Date.now()-t<${site.ageGateDays}*864e5)document.documentElement.classList.add("cm-age-ok")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The site sets its own black and white. This asks Dark Reader not to recolor it: on a phone with a
            dark-mode extension the white logo, the white buttons and the pale seltzers were all darkened. */}
        <meta name="darkreader-lock" />
        <link rel="preload" href="/fonts/MonaSans-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* Cinzel is not preloaded on purpose. With a second font preload, Safari's engine never finished its
            font loading on later pages of a visit (document.fonts.ready stayed pending). It loads from the CSS. */}
        {site.ageGateEnabled ? <script dangerouslySetInnerHTML={{ __html: rememberAge }} /> : null}
        {/* Without scripts there is no way to answer the gate, so it stays out of the way. */}
        <noscript>
          <style>{".cm-gate-overlay{display:none}"}</style>
        </noscript>
      </head>
      <body className="cm-root" data-theme="paper">
        {site.ageGateEnabled ? <AgeGate /> : null}
        <div className="cm-site" id="site">
          <a className="cm-skip cm-body-strong" href="#main">
            Skip to content
          </a>
          <ReviewBar />
          <NoticeBanner />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ActionBar />
        </div>
        {site.indexable ? <JsonLd data={breweryLd()} /> : null}
      </body>
    </html>
  );
}
