import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  createSeoMetadata,
  directServiceCities,
  HOME_PAGE_DESCRIPTION,
  HOME_PAGE_TITLE,
  SITE_ORIGIN,
  socialLinks,
} from "@/components/site-config";
import "./globals.css";

const homeSeo = createSeoMetadata(HOME_PAGE_TITLE, HOME_PAGE_DESCRIPTION, "/");

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GIDS Logistics",
  telephone: "+2349035775815",
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/gids-icon.png`,
  sameAs: socialLinks.map((social) => social.href),
  areaServed: directServiceCities.map((name) => ({ "@type": "City", name })),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: HOME_PAGE_TITLE,
    template: "%s | GIDS Logistics",
  },
  description: HOME_PAGE_DESCRIPTION,
  openGraph: homeSeo.openGraph,
  twitter: homeSeo.twitter,
  other: {
    "business-profile-verification": "UunfGiIxy_B9OqFK3905rnaOLUzmu0Ula_orFZsGfUc",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3F3F3",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
