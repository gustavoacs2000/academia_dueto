import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteMetadata";

export const dynamic = "force-static";

const routes = [
  {
    path: "/",
    priority: 1,
    changeFrequency: "weekly",
    images: [siteConfig.ogImage, "/images/dueto/uploads/home_hero/home.png"],
  },
  {
    path: "/cursos",
    priority: 0.9,
    changeFrequency: "monthly",
    images: [
      "/images/dueto/gallery-recital-181.webp",
      "/images/dueto/course-violoncelo.webp",
      "/images/dueto/course-violao.webp",
      "/images/dueto/course-piano.jpeg",
    ],
  },
  {
    path: "/professores",
    priority: 0.75,
    changeFrequency: "monthly",
    images: [
      "/images/dueto/teacher-guilherme.jpeg",
      "/images/dueto/teacher-jordana.jpeg",
      "/images/dueto/teacher-gabriel.jpeg",
      "/images/dueto/teacher-lucas.jpeg",
      "/images/dueto/teacher-hellen-violoncelo.jpeg",
      "/images/dueto/teacher-alfredo.png",
    ],
  },
  {
    path: "/contato",
    priority: 0.85,
    changeFrequency: "monthly",
    images: ["/images/dueto/contato-academia.webp"],
  },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, priority, changeFrequency, images }) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
    images: images.map((image) => `${siteConfig.url}${image}`),
  }));
}
