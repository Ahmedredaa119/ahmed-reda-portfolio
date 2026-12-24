import type { MetadataRoute } from "next";
import { languages } from "@/content/types";
import { work } from "@/content/work";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/resume", ...work.map((item) => `/work/${item.slug}`)];
  return paths.flatMap((path) => languages.map((lang) => ({
    url: `${siteUrl}/${lang}${path}`,
    alternates: { languages: { en: `${siteUrl}/en${path}`, ar: `${siteUrl}/ar${path}` } },
  })));
}
