import type { Metadata } from "next";
import ContatoClient, { type ContactPhoto } from "./ContatoClient";
import JsonLd from "@/components/seo/JsonLd";
import { readPhotoLibrary } from "@/lib/photoLibrary";
import { siteConfig } from "@/lib/siteMetadata";
import { absoluteUrl, breadcrumbJsonLd, defaultOpenGraphImage } from "@/lib/seo";

const CONTACT_FALLBACK: ContactPhoto = {
  src: "/images/dueto/contato-academia.webp",
  alt: "Entrada da Dueto Academia de Música em Brasília",
  focalX: 50,
  focalY: 5,
  zoom: 100,
};

export const metadata: Metadata = {
  title: "Contato e Aula Experimental de Música em Brasília",
  description:
    "Agende uma aula experimental de música em Brasília na Dueto Academia. Atendimento para violino, viola, violoncelo, violão e piano.",
  keywords: [
    "aula experimental de música em Brasília",
    "contato escola de música Brasília",
    "matrícula aula de música Brasília",
    "Dueto Academia contato",
    "WhatsApp Dueto Academia de Música",
  ],
  alternates: {
    canonical: "/contato",
    languages: {
      "pt-BR": "/contato",
    },
  },
  openGraph: {
    title: "Contato e Aula Experimental de Música em Brasília | Dueto Academia",
    description:
      "Agende uma aula experimental na Dueto Academia de Música em Brasília.",
    url: "/contato",
    images: [defaultOpenGraphImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contato e Aula Experimental | Dueto Academia",
    description:
      "Agende uma aula experimental de música em Brasília.",
    images: [siteConfig.ogImage],
  },
};

export default async function ContatoPage() {
  const photoLibrary = await readPhotoLibrary();
  const first = photoLibrary.contato_capa.items[0];
  const contactPhoto: ContactPhoto = {
    src: first?.src || CONTACT_FALLBACK.src,
    alt: first?.alt || CONTACT_FALLBACK.alt,
    focalX: typeof first?.focalX === "number" ? first.focalX : CONTACT_FALLBACK.focalX,
    focalY: typeof first?.focalY === "number" ? first.focalY : CONTACT_FALLBACK.focalY,
    zoom: typeof first?.zoom === "number" ? first.zoom : CONTACT_FALLBACK.zoom,
    mobileFocalX: typeof first?.mobileFocalX === "number" ? first.mobileFocalX : undefined,
    mobileFocalY: typeof first?.mobileFocalY === "number" ? first.mobileFocalY : undefined,
    mobileZoom: typeof first?.mobileZoom === "number" ? first.mobileZoom : undefined,
  };
  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Contato", path: "/contato" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": `${siteConfig.url}/contato#contact-page`,
      url: absoluteUrl("/contato"),
      name: "Contato da Dueto Academia de Música",
      description: metadata.description,
      inLanguage: siteConfig.language,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#music-school`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl(contactPhoto.src),
      },
      mainEntity: {
        "@id": `${siteConfig.url}/#music-school`,
      },
      potentialAction: {
        "@type": "CommunicateAction",
        name: "Agendar aula experimental",
        target: siteConfig.whatsappUrl,
      },
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContatoClient contactPhoto={contactPhoto} />
    </>
  );
}
