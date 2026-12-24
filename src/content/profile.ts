import type { Text } from "./types";

export const profile = {
  name: { en: "Ahmed Reda", ar: "أحمد رضا" } satisfies Text,
  role: {
    en: "Front-end developer, UI/UX designer and video editor",
    ar: "مطوّر واجهات أمامية، ومصمّم UI/UX، ومونتير فيديو",
  } satisfies Text,
  headline: {
    en: "I build modern, responsive web apps that put the user first, from the first Figma frame to live code.",
    ar: "أبني تطبيقات ويب حديثة ومتجاوبة تضع المستخدم أولًا، من أول تصميم في Figma حتى الكود المنشور.",
  } satisfies Text,
  /** Change this line when your availability changes. */
  availability: {
    en: "Open to front-end internships, junior roles and freelance projects.",
    ar: "متاح لفرص التدريب والوظائف المبتدئة ومشاريع العمل الحر.",
  } satisfies Text,
  location: { en: "Mansoura, Egypt", ar: "المنصورة، مصر" } satisfies Text,
  about: [
    {
      en: "I'm Ahmed Reda, a front-end developer and UI/UX designer from Mansoura. I build clean, responsive interfaces that are easy to use, and I design them myself in Figma before I write a line of code.",
      ar: "أنا أحمد رضا، مطوّر واجهات أمامية ومصمّم UI/UX من المنصورة. أبني واجهات نظيفة ومتجاوبة وسهلة الاستخدام، وأصمّمها بنفسي في Figma قبل أن أكتب أول سطر كود.",
    },
    {
      en: "I started programming in 2025, trained in front-end development at the National Telecommunication Institute, then in UI/UX design in 2026. Since then I've turned what I learn into real projects: an interactive 3D site in React and Three.js for the NASA Space Apps Challenge, a car-parts app designed from user research to final screens, and 12 responsive websites live online. Today I'm adding machine learning for data analysis to my toolkit.",
      ar: "بدأت رحلتي مع البرمجة عام 2025، فتدرّبت على تطوير الواجهات في المعهد القومي للاتصالات، ثم على تصميم UI/UX عام 2026. ومن وقتها أحوّل كل ما أتعلّمه إلى مشاريع حقيقية: موقع تفاعلي ثلاثي الأبعاد بـ React وThree.js شاركت به في تحدي NASA Space Apps، وتطبيق لقطع غيار السيارات صمّمته من بحث المستخدمين حتى الشاشات النهائية، و12 موقعًا متجاوبًا منشورًا على الإنترنت. واليوم أضيف إلى أدواتي تعلّم الآلة وتحليل البيانات.",
    },
    {
      en: "I study computer science, I edit video, and I'm looking for a team where I can contribute, keep learning and ship products people enjoy using.",
      ar: "أدرس علوم الحاسب وأعمل في مونتاج الفيديو، وأبحث عن فريق أضيف إليه وأتعلّم منه وأبني معه منتجات يستمتع الناس باستخدامها.",
    },
  ] satisfies Text[],
  spokenLanguages: {
    en: "Arabic (native), English (B1), German (A2)",
    ar: "العربية (اللغة الأم)، الإنجليزية (B1)، الألمانية (A2)",
  } satisfies Text,
  /** Levels follow the CEFR scale, A1 (1) to C2 (6); native fills the bar. */
  languageLevels: [
    { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" }, step: 6 },
    { name: { en: "English", ar: "الإنجليزية" }, level: { en: "B1, intermediate", ar: "B1، متوسط" }, step: 3 },
    { name: { en: "German", ar: "الألمانية" }, level: { en: "A2, elementary", ar: "A2، مبتدئ" }, step: 2 },
  ] satisfies { name: Text; level: Text; step: number }[],
  /** The code card beside the About text. Keys and values stay in English: it is code. */
  /** The About code card. Location and start year sit in the facts beside it, so they are not repeated here. */
  codeCard: [
    ["roles", '["Front-end", "UI/UX design", "Video editing"]'],
    ["stack", '["React", "JavaScript", "Three.js", "Figma"]'],
    ["learning", '["Machine Learning", "Next.js", "TypeScript"]'],
    ["openTo", '["internships", "junior roles", "freelance"]'],
  ] as [string, string][],
  email: "ahmed765re@gmail.com",
  phone: "+201062370792",
  phoneDisplay: "+20 106 237 0792",
  github: "https://github.com/Ahmedredaa119",
  githubUser: "Ahmedredaa119",
  linkedin: "https://www.linkedin.com/in/ahmed-reda187/",
  cv: "/Ahmed-Reda-CV.pdf",
};
