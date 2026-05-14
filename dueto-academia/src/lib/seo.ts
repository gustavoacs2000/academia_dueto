import { siteConfig } from "@/lib/siteMetadata";

type BreadcrumbItem = {
  name: string;
  path: string;
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export const defaultOpenGraphImage = {
  url: siteConfig.ogImage,
  width: 1200,
  height: 630,
  alt: "Dueto Academia de Música em Brasília",
};

export const defaultRobots = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
} as const;

export function schoolJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MusicSchool",
    "@id": `${siteConfig.url}/#music-school`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    image: absoluteUrl(siteConfig.ogImage),
    logo: absoluteUrl("/images/dueto/brand-logo-blue.png"),
    priceRange: "R$",
    sameAs: siteConfig.sameAs,
    address: {
      "@type": "PostalAddress",
      ...siteConfig.address,
    },
    areaServed: siteConfig.areaServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    openingHoursSpecification: siteConfig.openingHours.map((hours) => ({
      "@type": "OpeningHoursSpecification",
      ...hours,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: "Portuguese",
      url: siteConfig.whatsappUrl,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cursos de música",
      itemListElement: siteConfig.courses.map((course) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name: `Aulas de ${course}`,
          provider: {
            "@id": `${siteConfig.url}/#music-school`,
          },
        },
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    publisher: {
      "@id": `${siteConfig.url}/#music-school`,
    },
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

