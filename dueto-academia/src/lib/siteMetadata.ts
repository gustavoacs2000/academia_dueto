export const siteConfig = {
  name: "Dueto Academia de Música",
  shortName: "Dueto Academia",
  url: "https://duetoacademia.com.br",
  description:
    "Aulas de música em Brasília-DF. Violino, viola de arco, violoncelo, violão e piano para crianças, jovens e adultos.",
  homeTitle: "Aulas de Música em Brasília | Dueto Academia",
  homeDescription:
    "Aulas de violino, viola de arco, violoncelo, violão e piano em Brasília. Escola de música acolhedora para crianças, jovens e adultos.",
  ogImage: "/images/dueto/og-home.jpg",
  locale: "pt_BR",
  language: "pt-BR",
  phone: "+55 61 99502-9627",
  whatsappUrl: "https://wa.me/5561995029627",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=QI%2025%2C%20bl.%20A%20-%20Ed.%20Real%20Mix%2C%20sala%20Cobertura%205%20-%20Guar%C3%A1%202%2C%20Bras%C3%ADlia%20-%20DF",
  areaServed: ["Brasília", "Guará", "Guará 2", "Distrito Federal"],
  sameAs: [
    "https://www.instagram.com/duetoacademiademusica/",
    "https://www.youtube.com/@duetoacademiademusica",
    "https://wa.me/5561995029627",
  ],
  keywords: [
    "aulas de música em Brasília",
    "escola de música em Brasília",
    "aula de violino em Brasília",
    "aula de viola de arco em Brasília",
    "aula de violoncelo em Brasília",
    "aula de violão em Brasília",
    "aula de piano em Brasília",
    "aula de música para crianças",
    "aula de música para adultos",
    "Dueto Academia de Música",
  ],
  courses: ["Violino", "Viola de Arco", "Violoncelo", "Violão", "Piano"],
  openingHours: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "20:00" },
    { dayOfWeek: "Saturday", opens: "08:00", closes: "15:00" },
  ],
  address: {
    streetAddress: "QI 25, bl. A - Ed. Real Mix, sala Cobertura 5 - Guará 2",
    addressLocality: "Brasília",
    addressRegion: "DF",
    addressCountry: "BR",
  },
} as const;
