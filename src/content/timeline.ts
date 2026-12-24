import type { Text } from "./types";

/** `current` marks work that is still going on; it gets a "Now" tag. */
export type ExperienceEntry = { when: Text; title: Text; place: Text; points: Text[]; current?: boolean };
/** No dates or scores here on purpose; the timeline above carries those. */
export type EducationEntry = { icon: "degree" | "training" | "course" | "event"; title: Text; detail: Text; place: Text };

/** The Experience timeline on the home page. Newest first. */
export const experience: ExperienceEntry[] = [
  {
    when: { en: "2026", ar: "2026" },
    current: true,
    title: { en: "Machine learning trainee", ar: "متدرب تعلّم الآلة" },
    place: { en: "NTI Mansoura", ar: "المعهد القومي للاتصالات، فرع المنصورة" },
    points: [
      { en: "Taking the Machine Learning for Data Analysis track.", ar: "أدرس مسار تعلّم الآلة لتحليل البيانات." },
    ],
  },
  {
    when: { en: "2026", ar: "2026" },
    title: { en: "NASA Space Apps Challenge", ar: "تحدي NASA Space Apps" },
    place: { en: "Participant, Galactic Problem Solver", ar: "مشارك، شهادة Galactic Problem Solver" },
    points: [
      { en: "Designed and built Beyond the Silence, a 3D site that shows children what happened to NASA's spacecraft after their missions.", ar: "صمّمت وبنيت Beyond the Silence، موقعًا ثلاثي الأبعاد يُري الأطفال ما حدث لمركبات NASA بعد انتهاء مهماتها." },
      { en: "Built it with React and Three.js and published it on Vercel.", ar: "بنيته بـ React وThree.js ونشرته على Vercel." },
    ],
  },
  {
    when: { en: "July 2026", ar: "يوليو 2026" },
    title: { en: "UI/UX design trainee", ar: "متدرب تصميم UI/UX" },
    place: { en: "National Telecommunication Institute (NTI)", ar: "المعهد القومي للاتصالات (NTI)" },
    points: [
      { en: "120-hour program, final score 87.5%.", ar: "برنامج 120 ساعة بتقييم نهائي 87.5%." },
      { en: "Took PHAROX, a car-parts app, from user research and flows to finished screens in Figma.", ar: "نقلت PHAROX، تطبيق قطع غيار السيارات، من بحث المستخدم ومساراته إلى شاشات نهائية في Figma." },
      { en: "Worked with a team on the Zara redesign, published on Behance.", ar: "عملت مع فريق على إعادة تصميم Zara المنشورة على Behance." },
    ],
  },
  {
    when: { en: "2025 to now", ar: "2025 حتى الآن" },
    current: true,
    title: { en: "Self-taught front-end practice", ar: "تعلّم ذاتي لتطوير الواجهات" },
    place: { en: "GitHub Pages", ar: "GitHub Pages" },
    points: [
      { en: "Built and published 12 responsive websites with HTML, CSS and JavaScript, credited to their original tutorials where they follow one.", ar: "بنيت ونشرت 12 موقعًا متجاوبًا بـ HTML وCSS وJavaScript، مع ذكر الدرس الأصلي لما اتّبع منها درسًا." },
      { en: "Each one has public code and a live link.", ar: "لكلٍّ منها كود منشور ورابط مباشر." },
    ],
  },
  {
    when: { en: "August 2025", ar: "أغسطس 2025" },
    title: { en: "Web development trainee", ar: "متدرب تطوير ويب" },
    place: { en: "National Telecommunication Institute (NTI)", ar: "المعهد القومي للاتصالات (NTI)" },
    points: [
      { en: "120-hour program, final score 81%.", ar: "برنامج 120 ساعة بتقييم نهائي 81%." },
      { en: "90 technical hours of front-end development and 30 hours on freelancing.", ar: "90 ساعة تقنية في تطوير الواجهات و30 ساعة في العمل الحر." },
    ],
  },
];

/** The Education and training cards under the timeline. */
export const education: EducationEntry[] = [
  {
    icon: "degree",
    title: { en: "Misr Higher Institute for Commerce and Computers", ar: "معهد مصر العالي للتجارة والحاسبات" },
    detail: { en: "Bachelor's in computer science", ar: "بكالوريوس علوم الحاسب" },
    place: { en: "Mansoura", ar: "المنصورة" },
  },
  {
    icon: "training",
    title: { en: "National Telecommunication Institute", ar: "المعهد القومي للاتصالات" },
    detail: { en: "Machine Learning for Data Analysis, in progress", ar: "تعلّم الآلة لتحليل البيانات، قيد الدراسة" },
    place: { en: "NTI Mansoura", ar: "NTI المنصورة" },
  },
  {
    icon: "training",
    title: { en: "National Telecommunication Institute", ar: "المعهد القومي للاتصالات" },
    detail: { en: "UI/UX design training", ar: "تدريب تصميم UI/UX" },
    place: { en: "NTI and ITIDA", ar: "NTI وإيتيدا" },
  },
  {
    icon: "training",
    title: { en: "National Telecommunication Institute", ar: "المعهد القومي للاتصالات" },
    detail: { en: "Web development training", ar: "تدريب تطوير الويب" },
    place: { en: "NTI and ITIDA", ar: "NTI وإيتيدا" },
  },
  {
    icon: "course",
    title: { en: "ITI Mahara-Tech", ar: "معهد ITI، مهارة تك" },
    detail: { en: "HTML and CSS, JavaScript, Python basics, network fundamentals, freelancing", ar: "HTML وCSS، وJavaScript، وأساسيات Python، وأساسيات الشبكات، والعمل الحر" },
    place: { en: "Online", ar: "عبر الإنترنت" },
  },
  {
    icon: "event",
    title: { en: "Google for Developers and ITI", ar: "Google for Developers ومعهد ITI" },
    detail: { en: "Build with AI, Masr Edition", ar: "Build with AI، نسخة مصر" },
    place: { en: "Online", ar: "عبر الإنترنت" },
  },
  {
    icon: "event",
    title: { en: "Rally Society, Mansoura University", ar: "Rally Society، جامعة المنصورة" },
    detail: { en: "Research to Startup conference", ar: "مؤتمر Research to Startup" },
    place: { en: "Mansoura", ar: "المنصورة" },
  },
];
