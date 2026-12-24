import type { IconName } from "@/components/icons";
import type { Text } from "./types";

/** tone picks the card colour; learning cards get dashed chips. */
export type SkillGroup = { title: Text; icon: IconName; tone: "sky" | "violet" | "teal" | "amber" | "slate"; items: string[]; proof: Text };

export const skills: SkillGroup[] = [
  {
    icon: "code",
    tone: "sky",
    title: { en: "Build", ar: "البناء" },
    items: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Three.js"],
    proof: {
      en: "React and Three.js run Beyond the Silence. The practice builds are HTML, CSS and JavaScript.",
      ar: "يعمل Beyond the Silence بـ React وThree.js، ومشاريع التدريب مبنية بـ HTML وCSS وJavaScript.",
    },
  },
  {
    icon: "pen",
    tone: "violet",
    title: { en: "Design", ar: "التصميم" },
    items: ["Figma", "UX research", "Information architecture", "User flows", "Prototyping"],
    proof: {
      en: "PHAROX and the Zara redesign cover research, structure and final screens.",
      ar: "يغطّي PHAROX وإعادة تصميم Zara البحث وهيكلة المحتوى والشاشات النهائية.",
    },
  },
  {
    icon: "terminal",
    tone: "teal",
    title: { en: "Programming", ar: "لغات البرمجة" },
    items: ["C#", "C++", "Python", "Dart", "SQL", "Prolog", "Assembly"],
    proof: {
      en: "Used in my computer science coursework and in small projects on GitHub.",
      ar: "أستخدمها في دراستي لعلوم الحاسب وفي مشاريع صغيرة على GitHub.",
    },
  },
  {
    icon: "book",
    tone: "amber",
    title: { en: "Learning next", ar: "أتعلّمه الآن" },
    items: ["Machine Learning", "Data Analysis", "Next.js", "TypeScript", "PHP", "MySQL"],
    proof: {
      en: "Now in the Machine Learning for Data Analysis track at NTI Mansoura. This site runs on Next.js and TypeScript.",
      ar: "أدرس حاليًا مسار تعلّم الآلة لتحليل البيانات في NTI المنصورة، وهذا الموقع مبني بـ Next.js وTypeScript.",
    },
  },
  {
    icon: "wrench",
    tone: "slate",
    title: { en: "Tools", ar: "الأدوات" },
    items: ["Git", "GitHub", "Vercel", "VS Code"],
    proof: {
      en: "Every build here has public code and a live link.",
      ar: "كل مشروع برمجي هنا له كود منشور ورابط مباشر.",
    },
  },
];
