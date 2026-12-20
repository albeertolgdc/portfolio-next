import type { MetadataRoute } from "next";
export const dynamic = "force-static";
const base = "https://portfolio-next-inky-rho.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/es", "/en", "/es/proyectos/catpuccino", "/en/projects/catpuccino", "/es/proyectos/mioupet", "/en/projects/mioupet", "/es/cv", "/en/cv"].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "/es" || path === "/en" ? 1 : 0.8,
  }));
}
