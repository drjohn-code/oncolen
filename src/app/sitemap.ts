import type { MetadataRoute } from "next";
import { companies } from "@/content/companies";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/contact", ...companies.map((c) => `/companies/${c.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
