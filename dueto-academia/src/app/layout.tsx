import type { Metadata } from "next";
import { cormorant, plusJakarta } from "@/lib/fonts";
import DuetoNavbar       from "@/components/dueto/DuetoNavbar";
import DuetoFooter       from "@/components/dueto/DuetoFooter";
import SocialFloatingCTA from "@/components/dueto/SocialFloatingCTA";
import JsonLd            from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteMetadata";
import { defaultOpenGraphImage, defaultRobots, schoolJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: siteConfig.homeTitle, template: "%s | Dueto Academia" },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [...siteConfig.keywords],
  category: "music education",
  robots: defaultRobots,
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
    },
  },
  openGraph: {
    title: siteConfig.homeTitle,
    description: siteConfig.homeDescription,
    url: "/",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [defaultOpenGraphImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.homeTitle,
    description: siteConfig.homeDescription,
    images: [siteConfig.ogImage],
  },
  other: {
    "geo.region": "BR-DF",
    "geo.placename": "Brasília",
    "business:contact_data:locality": siteConfig.address.addressLocality,
    "business:contact_data:region": siteConfig.address.addressRegion,
    "business:contact_data:country_name": "Brasil",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${plusJakarta.variable}`}>
      <body className="antialiased">
        <JsonLd data={[schoolJsonLd(), websiteJsonLd()]} />
        <DuetoNavbar />
        <main>{children}</main>
        <DuetoFooter />
        <SocialFloatingCTA />
      </body>
    </html>
  );
}
