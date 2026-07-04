import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, MapPin } from "lucide-react";
import GalleryCarousel from "@/components/dueto/GalleryCarousel";
import JsonLd from "@/components/seo/JsonLd";
import { readPhotoLibrary } from "@/lib/photoLibrary";
import { buildResponsivePhotoStyle } from "@/lib/photoStyles";
import { siteConfig } from "@/lib/siteMetadata";
import { absoluteUrl, breadcrumbJsonLd, defaultOpenGraphImage } from "@/lib/seo";

const MAPS_PLACE_URL =
  "https://www.google.com/maps/search/?api=1&query=QI%2025%2C%20bl.%20A%20-%20Ed.%20Real%20Mix%2C%20sala%20Cobertura%205%20-%20Guar%C3%A1%202%2C%20Bras%C3%ADlia%20-%20DF";
const MAPS_REVIEWS_URL = "https://share.google/bu1mjkRi7PTrKvnhJ";
const MAPS_EMBED_URL =
  "https://www.google.com/maps?hl=pt-BR&q=QI%2025%2C%20bl.%20A%20-%20Ed.%20Real%20Mix%2C%20sala%20Cobertura%205%20-%20Guar%C3%A1%202%2C%20Bras%C3%ADlia%20-%20DF&z=17&output=embed";
const HERO_FALLBACK = {
  src: "/images/dueto/uploads/home_hero/home.png",
  alt: "Aluna tocando violino na Dueto Academia de Música",
};
const FILOSOFIA_FALLBACK = {
  src: "/images/dueto/gallery-recital-796.webp",
  alt: "Alunos tocando violino em apresentação da Dueto Academia",
};

/** Google Reviews aggregate data */
const GOOGLE_RATING = 5.0;
const GOOGLE_REVIEW_COUNT = 33;

export const metadata: Metadata = {
  title: { absolute: siteConfig.homeTitle },
  description: siteConfig.homeDescription,
  keywords: [
    "aulas de música em Brasília",
    "escola de música Brasília",
    "aula de violino Brasília",
    "aula de piano Brasília",
    "aula de violão Brasília",
    "aula experimental de música Brasília",
  ],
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
};

// --- Data (Google Reviews – real reviews from Google Maps) --------------------

const REVIEWS = [
  {
    id: 1,
    name: "Samira Amorim",
    initials: "SA",
    rating: 5,
    text: "A escola Duetto é maravilhosa, os profissionais são extremamente cordiais e competentes, queria destacar minha querida professora Hellen é um doce de pessoa estou encantada com minhas aulas de Cello, e o Guilherme e Jordana são uns queridos muito cordiais e as instalações da escola são bem novinhas tudo pensando com muito carinho, enfim tudo EXCELENTE!!",
    date: "Há 1 mês",
    source: "Google" as const,
  },
  {
    id: 2,
    name: "Gabriel Felipe",
    initials: "GF",
    rating: 5,
    text: "Faço aulas de violino aqui e recomendo muito! A academia é excelente, com professores bem capacitados e um ambiente ótimo para aprender. Um destaque especial para a professora Jordana, que é extremamente dedicada e faz toda a diferença nas aulas!",
    date: "Há 2 meses",
    source: "Google" as const,
  },
  {
    id: 3,
    name: "danielle branco",
    initials: "DB",
    rating: 5,
    text: "Aprender violino aqui tem sido uma experiência transformadora. A professora Jordana é simplesmente incrível — os dois são pacientes, dedicados e apaixonados pelo que fazem. Ela consegue transmitir confiança e inspiração em cada aula, tornando o aprendizado leve e motivador.",
    date: "Há 2 meses",
    source: "Google" as const,
  },
  {
    id: 4,
    name: "Maria Augusta",
    initials: "MA",
    rating: 5,
    text: "Foi espetacular. Minha filha quem faz aulas de violino no Estúdio Dueto. E desde o primeiro dia de aula que vi o quanto o Prof. Guilherme é atento aos detalhes. Paciente e amável. Ótimo professor. Parabéns.",
    date: "Há 3 anos",
    source: "Google" as const,
  },
  {
    id: 5,
    name: "Mário Júnio",
    initials: "MJ",
    rating: 5,
    text: "Academia excelente!! Os proprietários são extremamente profissionais e acolhedores, assim como os demais professores. Super indico!",
    date: "Há 1 semana",
    source: "Google" as const,
  },
  {
    id: 6,
    name: "Maísa Aguiar",
    initials: "MA",
    rating: 5,
    text: "Excelente escola de música. Ambiente agradável e professores dedicados. Meu filho evoluiu muito rápido no violino!",
    date: "Há 2 meses",
    source: "Google" as const,
  },
];

const GALLERY = [
  { src: "/images/dueto/gallery-recital-009.webp",  alt: "Orquestra de alunos em apresentação no recital", wide: true  },
  { src: "/images/dueto/gallery-recital-018.webp",  alt: "Professora e alunos tocando violino no recital", wide: true  },
  { src: "/images/dueto/gallery-recital-181.webp",  alt: "Aluna em solo de violino no palco",              wide: false },
  { src: "/images/dueto/gallery-recital-188.webp",  alt: "Aluno em solo de violino durante o recital",     wide: false },
  { src: "/images/dueto/gallery-recital-200.webp",  alt: "Professor em apresentação solo de viola",         wide: false },
  { src: "/images/dueto/gallery-recital-250.webp",  alt: "Alunos e professores no palco durante recital",   wide: true  },
  { src: "/images/dueto/gallery-recital-286.webp",  alt: "Aluna tocando violino ao lado da árvore de Natal",wide: false },
  { src: "/images/dueto/gallery-recital-299.webp",  alt: "Apresentação coletiva de violinos no palco",      wide: true  },
  { src: "/images/dueto/gallery-recital-327.webp",  alt: "Professor em apresentação de violino no recital", wide: false },
  { src: "/images/dueto/gallery-recital-329.webp",  alt: "Aluno se apresentando com violino no recital",    wide: true  },
  { src: "/images/dueto/gallery-recital-344.webp",  alt: "Foto oficial do grupo após o recital",            wide: true  },
  { src: "/images/dueto/gallery-recital-352.webp",  alt: "Turma reunida na cerimônia de encerramento",      wide: true  },
  { src: "/images/dueto/gallery-recital-581.webp",  alt: "Aluna em performance de violino no palco",        wide: true  },
  { src: "/images/dueto/gallery-recital-796.webp",  alt: "Dueto de cordas em apresentação no recital",      wide: true  },
  { src: "/images/dueto/gallery-recital-871.webp",  alt: "Professor em solo de viola no recital",           wide: true  },
  { src: "/images/dueto/gallery-recital-1260.webp", alt: "Grupo de alunos e professores após apresentação", wide: true  },
];

// --- Reusable stars -----------------------------------------------------------

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className={i < count ? "text-[#D4A843] fill-[#D4A843]" : "text-stone-200"} />
      ))}
    </div>
  );
}

// --- Page ---------------------------------------------------------------------

export default async function DuetoHomePage() {
  const photoLibrary = await readPhotoLibrary();
  const heroPhoto = photoLibrary.home_hero.items[0] ?? HERO_FALLBACK;
  const filosofiaPhoto = photoLibrary.home_filosofia.items[0] ?? FILOSOFIA_FALLBACK;
  const galleryPhotos = (photoLibrary.home_galeria.items.length > 0
    ? photoLibrary.home_galeria.items
    : GALLERY
  ).map((item) => ({
    src: item.src,
    alt: item.alt,
    focalX: "focalX" in item ? item.focalX : undefined,
    focalY: "focalY" in item ? item.focalY : undefined,
    zoom: "zoom" in item ? item.zoom : undefined,
    mobileFocalX: "mobileFocalX" in item ? item.mobileFocalX : undefined,
    mobileFocalY: "mobileFocalY" in item ? item.mobileFocalY : undefined,
    mobileZoom: "mobileZoom" in item ? item.mobileZoom : undefined,
  }));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${siteConfig.url}/#home`,
      url: siteConfig.url,
      name: siteConfig.homeTitle,
      description: siteConfig.homeDescription,
      inLanguage: siteConfig.language,
      isPartOf: {
        "@id": `${siteConfig.url}/#website`,
      },
      about: {
        "@id": `${siteConfig.url}/#music-school`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl(heroPhoto.src),
      },
    },
    breadcrumbJsonLd([{ name: "Início", path: "/" }]),
  ];

  return (
    <div className="bg-[#FAF6EF]">
      <JsonLd data={jsonLd} />

      {/* --- 01 - HERO ------------------------------------------------------ */}
      <section className="relative w-full min-h-[100svh] overflow-hidden flex flex-col" aria-label="Dueto Academia de Música">

        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover dueto-responsive-photo"
            style={buildResponsivePhotoStyle(heroPhoto)}
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgUE/8QAHhAAAQQCAwAAAAAAAAAAAAAAAQIDBAUREiEx/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AqzWtnas6fXpaSYeM3LiuZiCeqiKD/9k="
          />
          {/* Gradient overlay - dark bottom for text */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,18,32,0.85) 0%, rgba(10,18,32,0.45) 45%, rgba(10,18,32,0.15) 100%)" }} />
          {/* Left vignette */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(10,18,32,0.4) 0%, transparent 55%)" }} />
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-start pt-24 sm:pt-28 lg:pt-[6.5rem] px-6 lg:px-16 max-w-[36rem]">
          <p className="text-white/70 text-[10px] font-medium tracking-[0.22em] uppercase mb-4 flex items-center gap-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <span className="w-6 h-px bg-[#D4A843]/60" />
            Brasília — DF · Desde 2015
          </p>

          <h1 className="font-normal leading-[1.04] text-white mb-6 uppercase text-[2.35rem] sm:text-[3.25rem] lg:text-[4.4rem]" style={{ fontFamily: "var(--font-family-brand)", fontWeight: 400, letterSpacing: 0 }}>
            Dueto Academia<br />
            <span className="text-white/85" style={{ fontFamily: "var(--font-family-brand)" }}>de Música</span>
          </h1>

          <div className="flex flex-wrap gap-3">
            <Link href="/cursos" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0F1820] text-sm font-medium hover:bg-stone-100 transition-all duration-200" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Conhecer os cursos
              <ArrowRight size={14} />
            </Link>
            <Link href="/contato" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-all duration-200" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Matricular-se
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-2 text-white/25" aria-hidden="true">
          <span className="text-[8px] tracking-[0.2em] uppercase" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Role</span>
          <div className="w-px h-8 bg-white/15 animate-bounce" />
        </div>
      </section>

      {/* --- 02 - FILOSOFIA ------------------------------------------------- */}
      <section className="py-24 lg:py-32 px-6 lg:px-16 bg-[#FAF6EF]" aria-labelledby="filosofia-heading">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-[0.92fr_1fr] gap-12 lg:gap-20 items-center">

          {/* Left - texto */}
          <div>
            <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#1A2E4A]/60 flex items-center gap-2 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <span className="w-5 h-px bg-[#D4A843]/50" />
              Nossa filosofia
            </p>
            <h2 id="filosofia-heading" className="font-normal leading-tight text-[#0F1820] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)", fontWeight: 400 }}>
              Cada aluno aprende no{" "}
              <em className="italic text-[#0F1820]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>seu tempo.</em>
            </h2>

            <div className="flex flex-col gap-4 text-sm leading-relaxed text-stone-500 text-justify" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              <p>
                Na Dueto, acreditamos que a música é uma linguagem que pertence
                a todos. Não existe idade certa para começar, nem ritmo correto
                para aprender — existe o tempo de cada pessoa, e nós o respeitamos.
              </p>
              <p>
                A Dueto oferece aulas de música em Brasília para crianças, jovens
                e adultos, com cursos de violino, viola de arco, violoncelo,
                violão e piano.
              </p>
              <p>
                O ensino personalizado é o coração da nossa escola. Cada aula é
                pensada a partir dos objetivos, da história e da personalidade do
                aluno. Trabalhamos com técnica rigorosa, mas sempre com leveza e
                alegria — porque aprender música deve ser uma experiência
                transformadora, não uma obrigação.
              </p>
              <p>
                Aqui, crianças desenvolvem concentração, coordenação e sensibilidade
                desde os primeiros anos. Adultos redescobrindo a música encontram
                um espaço sem julgamentos, onde o progresso é celebrado em cada
                pequena conquista. E músicos avançados encontram o rigor técnico
                que precisam para ir além.
              </p>
            </div>

            <div className="hidden">
              {[
                { value: "10+", label: "Anos de história"     },
                { value: "200+", label: "Alunos formados"     },
                { value: "5",   label: "Instrumentos"         },
                { value: "5★",  label: "Avaliação no Google"  },
              ].map(({ value, label }) => (
                <div key={label} className="relative overflow-hidden rounded-2xl border border-[#1A2E4A]/8 bg-white/70 px-4 py-4 shadow-sm shadow-[#1A2E4A]/5">
                  <div className="absolute inset-x-0 top-0 h-1 bg-[#D4A843]/55" />
                  <span className="font-normal text-[#0F1820] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem" }}>{value}</span>
                  <span className="mt-1 block text-[10px] text-stone-500" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - image */}
          <div className="relative w-full max-w-[29rem] justify-self-end">
            {/* Decorative blob */}
            <div className="hidden absolute inset-6 rounded-3xl opacity-50" style={{ background: "linear-gradient(135deg, #F0E4D0 0%, #E8D4C0 100%)" }} />
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#1A2E4A]/6 shadow-xl shadow-[#1A2E4A]/8">
              <Image
                src={filosofiaPhoto.src}
                alt={filosofiaPhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover dueto-responsive-photo"
                style={buildResponsivePhotoStyle(filosofiaPhoto)}
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABgUE/8QAHhAAAQQCAwAAAAAAAAAAAAAAAQIDBAUREiEx/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AqzWtnas6fXpaSYeM3LiuZiCeqiKD/9k="
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- 03 - MURAL DE FOTOS -------------------------------------------- */}
      <section className="py-20 lg:py-24 bg-[#F0EBE0]" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-6xl px-6 lg:px-16">
          <div className="mb-12 text-center">
            <h2 id="gallery-heading" className="font-medium tracking-[0.22em] uppercase text-[#1A2E4A]/60 flex items-center justify-center gap-2 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "28px" }}>
              <span className="w-5 h-px bg-[#D4A843]/50" />
              Galeria
              <span className="w-5 h-px bg-[#D4A843]/50" />
            </h2>
          </div>

          <GalleryCarousel images={galleryPhotos} intervalMs={5000} />
        </div>
      </section>

      {/* --- 04 - AVALIAÇÕES GOOGLE ----------------------------------------- */}
      <section className="py-24 lg:py-32 bg-[#FAF6EF]" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-6xl px-6 lg:px-16">

          {/* Header */}
          <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#1A2E4A]/60 flex items-center gap-2 mb-3" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <span className="w-5 h-px bg-[#D4A843]/50" />
                Avaliações no Google
              </p>
              <h2 id="reviews-heading" className="font-normal text-[#0F1820]" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 400 }}>
                O que nossos alunos{" "}
                <em className="italic text-[#1A2E4A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>dizem</em>
              </h2>
            </div>
            {/* Google badge */}
            <Link
              href={MAPS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-5 py-3 rounded-xl border border-[#1A2E4A]/8 bg-white transition-colors hover:border-[#1A2E4A]/25"
            >
              {/* Google "G" icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <div className="flex flex-col items-center">
                <span className="font-normal text-[#0F1820] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem" }}>{GOOGLE_RATING.toFixed(1)}</span>
                <Stars count={5} />
                <span className="text-[9px] text-stone-400 mt-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{GOOGLE_REVIEW_COUNT} avaliações</span>
              </div>
            </Link>
          </div>

          {/* Review cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {REVIEWS.map((review) => (
              <div key={review.id} className="flex flex-col bg-white rounded-2xl border border-stone-100 p-5 hover:border-[#1A2E4A]/10 hover:shadow-lg hover:shadow-[#1A2E4A]/5 transition-all duration-300">
                {/* Stars + Google source */}
                <div className="flex items-center justify-between mb-1">
                  <Stars count={review.rating} />
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Avaliação do Google" className="opacity-40">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>

                {/* Text */}
                <p className="text-base leading-relaxed text-stone-700 my-3 flex-1 italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Divider */}
                <div className="h-px bg-stone-50 mb-4" />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1A2E4A]/8 shrink-0 flex items-center justify-center">
                    <span className="text-xs font-semibold text-[#1A2E4A]/60" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {review.initials}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0F1820] leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{review.name}</p>
                    <p className="text-[10px] text-stone-400" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{review.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link
              href={MAPS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#1A2E4A]/20 text-[#1A2E4A] text-sm font-medium hover:bg-white transition-colors"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Ver todas as {GOOGLE_REVIEW_COUNT} avaliações no Google
            </Link>
          </div>
        </div>
      </section>

      {/* --- 05 - LOCALIZAÇÃO ----------------------------------------------- */}
      <section className="bg-[#0A1220] py-24 lg:py-32" aria-labelledby="location-heading">
        <div className="mx-auto max-w-6xl px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 items-center">

            {/* Info */}
            <div>
              <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-white/55 flex items-center gap-2 mb-5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                <span className="w-5 h-px bg-[#D4A843]/35" />
                Onde estamos
              </p>
              <h2 id="location-heading" className="font-normal text-white mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", fontWeight: 400 }}>
                Venha nos{" "}
                <em className="italic text-white/85" style={{ fontFamily: "'Cormorant Garamond', serif" }}>visitar</em>
              </h2>

              <div className="flex flex-col gap-4 mb-8">
                {[
                  { icon: "📍", label: "Endereço",  value: "QI 25, bl. A - Ed. Real Mix, sala Cobertura 5 - Guará 2" },
                  { icon: "🕐", label: "Horários",  value: "Segunda a sexta: 09h às 20h · Sábado: 08h às 15h" },
                  { icon: "📞", label: "Telefone",  value: "(61) 99502-9627" },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center shrink-0 text-base">{icon}</div>
                    <div>
                      <p className="text-[10px] text-white/28" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{label}</p>
                      <p className="text-sm text-white/65" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href={MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4A843] text-[#0A1220] text-sm font-medium hover:bg-[#e6bc5a] transition-all duration-200"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <MapPin size={14} />
                Como chegar
              </Link>
            </div>

            {/* Google Maps embed */}
            <div className="relative rounded-2xl overflow-hidden border border-white/8 shadow-2xl shadow-black/30" style={{ aspectRatio: "16/9" }}>
              <iframe
                title="Localização da Dueto Academia de Música"
                src={MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- 06 - CTA FINAL ------------------------------------------------- */}
      <section className="py-20 lg:py-24 bg-[#FAF6EF] text-center px-6">
        <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#1A2E4A]/60 flex items-center justify-center gap-2 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          <span className="w-5 h-px bg-[#D4A843]/50" />
          Comece agora
          <span className="w-5 h-px bg-[#D4A843]/50" />
        </p>
        <h2 className="font-normal text-[#0F1820] mb-4" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 400 }}>
          Que tal vir conhecer a nossa{" "}
          <em className="italic text-[#1A2E4A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>escola?</em>
        </h2>
        <p className="text-sm text-stone-500 max-w-md mx-auto mb-8" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Agende uma aula experimental por R$ 20 e descubra, na prática, qual instrumento tem mais a ver com você. O valor vira desconto na matrícula se você decidir continuar.
        </p>
        <Link href="/contato" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#1A2E4A] text-white text-sm font-medium hover:bg-[#243d5e] transition-all duration-200" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Agendar aula experimental
          <ArrowRight size={14} />
        </Link>
      </section>

    </div>
  );
}



