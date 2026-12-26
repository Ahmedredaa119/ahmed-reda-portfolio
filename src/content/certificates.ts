import type { Certificate } from "./types";

/**
 * To add one: put <id>.webp and <id>.pdf in /public/certificates,
 * then add an entry here with the image's width and height.
 */
export const certificates: Certificate[] = [
  { id: "nasa-space-apps", width: 1400, height: 1082,
    title: { en: "Galactic Problem Solver", ar: "Galactic Problem Solver" },
    issuer: { en: "NASA Space Apps Challenge", ar: "تحدي NASA Space Apps" },
    date: { en: "November 2026", ar: "نوفمبر 2026" } },
  { id: "nti-uiux", width: 1400, height: 1082,
    title: { en: "UI/UX Design", ar: "تصميم UI/UX" },
    issuer: { en: "NTI and ITIDA", ar: "المعهد القومي للاتصالات وإيتيدا" },
    date: { en: "July 2026", ar: "يوليو 2026" },
    detail: { en: "120 hours, 87.5%", ar: "120 ساعة، 87.5%" } },
  { id: "nti-web", width: 1400, height: 1082,
    title: { en: "Web Designer", ar: "تصميم وتطوير الويب" },
    issuer: { en: "NTI and ITIDA", ar: "المعهد القومي للاتصالات وإيتيدا" },
    date: { en: "August 2025", ar: "أغسطس 2025" },
    detail: { en: "120 hours, 81%", ar: "120 ساعة، 81%" } },
  { id: "build-with-ai", width: 1400, height: 788,
    title: { en: "Build with AI, Masr Edition", ar: "Build with AI، نسخة مصر" },
    issuer: { en: "Google for Developers and ITI", ar: "Google for Developers ومعهد ITI" },
    date: { en: "Virtual sessions", ar: "جلسات عبر الإنترنت" } },
  { id: "rally-society", width: 1400, height: 788,
    title: { en: "Research to Startup conference", ar: "مؤتمر Research to Startup" },
    issuer: { en: "Rally Society, Mansoura University", ar: "Rally Society، جامعة المنصورة" },
    date: { en: "December 2025", ar: "ديسمبر 2025" } },
];
