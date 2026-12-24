import { languages, type Lang } from "@/content/types";

const host = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const siteUrl = host.replace(/\/$/, "");
export const isLang = (value: string): value is Lang => (languages as readonly string[]).includes(value);
export const alternates = (path = "") => ({
  languages: { en: `/en${path}`, ar: `/ar${path}`, "x-default": `/en${path}` },
});
