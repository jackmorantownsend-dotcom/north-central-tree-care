import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { towns } from "@/lib/towns";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-26");
  const paths = [
    "",
    "/services",
    "/service-areas",
    "/about",
    "/faq",
    "/contact",
    "/guides",
    ...services.map((service) => `/services/${service.slug}`),
    ...towns.map((town) => `/service-areas/${town.slug}`),
    ...guides.map((guide) => `/guides/${guide.slug}`),
  ];

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/service-areas/") ? 0.8 : 0.7,
  }));
}
