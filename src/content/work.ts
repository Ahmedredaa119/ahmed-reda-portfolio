import type { CaseStudy, Picture } from "./types";

const nasa = (file: string, en: string, ar: string, phone = false): Picture => ({
  src: `/work/beyond-the-silence/${file}.webp`,
  width: phone ? 390 : 1440,
  height: phone ? 844 : 900,
  alt: { en, ar },
});
const pharox = (file: string, en: string, ar: string): Picture => ({
  src: `/work/pharox/${file}.webp`, width: 390, height: 845, alt: { en, ar },
});
const zara = (file: string, width: number, height: number, en: string, ar: string): Picture => ({
  src: `/work/zara/${file}.webp`, width, height, alt: { en, ar },
});

const shot = (folder: string, file: string, en: string, ar: string): Picture => {
  const phone = file.startsWith("m-");
  return { src: `/work/${folder}/${file}.webp`, width: phone ? 390 : 1440, height: phone ? 844 : 900, alt: { en, ar } };
};

/** Order here is the order on the home page. */
export const work: CaseStudy[] = [
  {
    slug: "beyond-the-silence",
    title: "Beyond the Silence",
    status: "live",
    kind: { en: "NASA Space Apps Challenge", ar: "تحدي NASA Space Apps" },
    year: "2026",
    summary: {
      en: "What happens to a spacecraft after its mission ends? A 3D website that lets children find out for themselves.",
      ar: "ماذا يحدث للمركبة الفضائية بعد انتهاء مهمتها؟ موقع ثلاثي الأبعاد يترك للأطفال اكتشاف الإجابة بأنفسهم.",
    },
    role: { en: "UI/UX design and front-end development", ar: "تصميم UI/UX وتطوير الواجهة" },
    tools: ["React", "Three.js", "Vite", "CSS"],
    links: [
      { label: { en: "Open the live site", ar: "افتح الموقع" }, href: "https://beyond-the-silence.vercel.app/" },
      { label: { en: "Case study on Behance", ar: "دراسة الحالة على Behance" }, href: "https://www.behance.net/gallery/260559881/Beyond-the-Silence-3D-space-museum-UXUI-case-study" },
      { label: { en: "View the code", ar: "شاهد الكود" }, href: "https://github.com/Ahmedredaa119/beyond-the-silence" },
    ],
    panel: "#04122E",
    coverLayout: "wide",
    cover: [nasa("d-home", "Home screen of Beyond the Silence with an astronaut, a probe and the site title", "الشاشة الرئيسية لموقع Beyond the Silence وفيها رائد فضاء ومسبار وعنوان الموقع")],
    problem: {
      en: "NASA's spacecraft have remarkable stories, but most of them are told in long articles written for adults. A child who wants to know where Voyager is now has to read a page of text to find out.",
      ar: "لمركبات NASA قصص مدهشة، لكن أغلبها مكتوب في مقالات طويلة للكبار. والطفل الذي يريد أن يعرف أين Voyager الآن عليه أن يقرأ صفحة كاملة ليصل إلى الإجابة.",
    },
    goal: {
      en: "Replace reading with handling. Let a child turn a spacecraft around, tap its parts and see how its story ended, on a phone, tablet or laptop.",
      ar: "أن تحلّ التجربة محلّ القراءة: يدير الطفل المركبة، ويلمس أجزاءها، ويرى كيف انتهت قصتها، على الهاتف أو التابلت أو اللابتوب.",
    },
    process: [
      { title: { en: "Start from one question", ar: "البداية من سؤال واحد" },
        body: { en: "Every spacecraft page answers the same thing: what was it for, and what happened to it?", ar: "كل صفحة مركبة تجيب عن السؤال نفسه: ما مهمتها، وماذا حدث لها؟" } },
      { title: { en: "Give the story four ways in", ar: "أربعة مداخل للقصة" },
        body: { en: "Explore the missions, inspect models in the 3D museum, follow a timeline from 1958 to today, or collect space facts.", ar: "استكشاف المهمات، أو فحص النماذج في المتحف ثلاثي الأبعاد، أو تتبّع خط زمني من 1958 إلى اليوم، أو جمع حقائق عن الفضاء." } },
      { title: { en: "Build the models in code", ar: "بناء النماذج بالكود" },
        body: { en: "Eight models drawn with Three.js geometry cover nine spacecraft, because the two Voyagers are twins. Tap a glowing part to read what it does.", ar: "ثمانية نماذج مرسومة بأشكال Three.js تمثّل تسع مركبات، لأن مركبتي Voyager متطابقتان. المس أي جزء مضيء لتقرأ وظيفته." } },
      { title: { en: "End with a reward", ar: "نهاية بمكافأة" },
        body: { en: "A ten-question quiz closes the visit and gives the child a Space Explorer badge.", ar: "اختبار من عشرة أسئلة يختم الزيارة ويمنح الطفل شارة مستكشف الفضاء." } },
    ],
    challenges: [
      { problem: { en: "3D model files are heavy to download, especially on a phone.", ar: "ملفات النماذج ثلاثية الأبعاد ثقيلة التحميل، خصوصًا على الهاتف." },
        solution: { en: "The site ships no model files at all. Every spacecraft is generated in the browser from code.", ar: "لا يحمّل الموقع أي ملفات نماذج، فكل مركبة تُنشأ داخل المتصفح من الكود." } },
      { problem: { en: "Several 3D scenes on one long page would keep the device working all the time.", ar: "وجود عدة مشاهد ثلاثية الأبعاد في صفحة طويلة يُبقي الجهاز مشغولًا طوال الوقت." },
        solution: { en: "Each scene stops rendering when it leaves the screen or the tab is hidden, and phones render at a lower pixel ratio.", ar: "يتوقف كل مشهد عن الرسم عند خروجه من الشاشة أو إخفاء التبويب، وتعمل الهواتف بدقة رسم أقل." } },
      { problem: { en: "On a phone, swiping up on a 3D model did nothing, so the page felt stuck.", ar: "على الهاتف، كان السحب لأعلى فوق النموذج لا يفعل شيئًا، فتبدو الصفحة عالقة." },
        solution: { en: "A vertical swipe now scrolls the page, and a sideways drag turns the model.", ar: "أصبح السحب الرأسي يحرّك الصفحة، والسحب الأفقي يدير النموذج." } },
    ],
    gallery: [
      { title: { en: "On a laptop", ar: "على اللابتوب" }, layout: "wide", pictures: [
        nasa("d-museum", "3D museum with Voyager 1 and its high-gain antenna selected", "المتحف ثلاثي الأبعاد وفيه Voyager 1 مع اختيار الهوائي"),
        nasa("d-explore", "Mission explorer showing the Space Shuttle", "مستكشف المهمات يعرض مكوك الفضاء"),
        nasa("d-timeline", "Timeline of space exploration starting in 1958", "خط زمني لاستكشاف الفضاء يبدأ من 1958"),
        nasa("d-quiz", "Quiz question about the farthest human-made object", "سؤال في الاختبار عن أبعد جسم صنعه الإنسان"),
      ] },
      { title: { en: "On a phone", ar: "على الهاتف" }, layout: "phones", pictures: [
        nasa("m-home", "Home screen on a phone", "الشاشة الرئيسية على الهاتف", true),
        nasa("m-explore", "Space Shuttle on a phone", "مكوك الفضاء على الهاتف", true),
        nasa("m-museum", "Voyager 1 in the museum on a phone", "Voyager 1 في المتحف على الهاتف", true),
      ] },
    ],
    outcome: {
      en: "The site is live, and the project earned me the Galactic Problem Solver certificate for taking part in the 2026 NASA Space Apps Challenge. It is an independent educational project and is not endorsed by NASA.",
      ar: "الموقع منشور ويعمل، وحصلت بمشاركتي في تحدي NASA Space Apps لعام 2026 على شهادة Galactic Problem Solver. المشروع تعليمي مستقل وغير معتمد من NASA.",
    },
  },
  {
    slug: "pharox",
    title: "PHAROX",
    status: "design",
    kind: { en: "Mobile app design", ar: "تصميم تطبيق موبايل" },
    year: "2026",
    summary: {
      en: "An app for finding the right car part, comparing nearby shops and knowing it fits before you pay.",
      ar: "تطبيق يساعدك على إيجاد قطعة الغيار الصحيحة، ومقارنة المحلات القريبة، والتأكد من أنها تناسب سيارتك قبل الدفع.",
    },
    role: { en: "UX research and UI design", ar: "بحث UX وتصميم UI" },
    tools: ["Figma", "User research", "Prototyping", "HTML and CSS"],
    links: [
      { label: { en: "Try the app", ar: "جرّب التطبيق" }, href: "/pharox" },
      { label: { en: "Case study on Behance", ar: "دراسة الحالة على Behance" }, href: "https://www.behance.net/gallery/260515155/PHAROX-car-spare-parts-app-UXUI-case-study" },
      { label: { en: "Open in Figma", ar: "افتح في Figma" }, href: "https://www.figma.com/design/Iws0ERpq9hdrbDBLc9tDAN/Untitled" },
    ],
    panel: "#17479E",
    coverLayout: "phones",
    cover: [
      pharox("05-home", "PHAROX home screen with the saved car, search and categories", "الشاشة الرئيسية في PHAROX وفيها السيارة المحفوظة والبحث والأقسام"),
      pharox("09-compare-offers", "Comparing three shops' offers for front brake pads", "مقارنة عروض ثلاثة محلات لتيل الفرامل الأمامي"),
      pharox("06-scan-a-part-ai", "Scanning a brake disc with the phone camera", "تصوير قرص الفرامل بكاميرا الهاتف"),
    ],
    problem: {
      en: "Buying a spare part means visiting shop after shop and comparing prices by hand. Drivers often don't know the part's name, and a wrong guess means a part that doesn't fit.",
      ar: "شراء قطعة غيار يعني زيارة محل بعد الآخر ومقارنة الأسعار يدويًا. وكثير من السائقين لا يعرفون اسم القطعة، والتخمين الخاطئ يعني قطعة لا تناسب السيارة.",
    },
    goal: {
      en: "Let a driver find a part by name, number or photo, see what each shop charges, and be sure it fits the saved car.",
      ar: "أن يجد السائق القطعة بالاسم أو الرقم أو الصورة، ويرى سعر كل محل، ويتأكد من أنها تناسب سيارته المحفوظة.",
    },
    process: [
      { title: { en: "Map the driver's journey", ar: "رسم رحلة السائق" },
        body: { en: "From the breakdown to the order, I marked where people get stuck: naming the part, choosing a shop, trusting the price and checking the fit.", ar: "من تعطّل السيارة إلى الطلب، حددت نقاط التعثّر: معرفة اسم القطعة، واختيار المحل، والثقة في السعر، والتأكد من التوافق." } },
      { title: { en: "Audit the alternatives", ar: "مراجعة البدائل" },
        body: { en: "Compared local stores, Facebook Marketplace and spare parts websites, then wrote user stories for car owners and mechanics.", ar: "قارنت المحلات المحلية وFacebook Marketplace ومواقع قطع الغيار، ثم كتبت قصص المستخدم لأصحاب السيارات والميكانيكيين." } },
      { title: { en: "Design the first version in Figma", ar: "تصميم النسخة الأولى في Figma" },
        body: { en: "Around thirty screens for buyers and sellers, during the NTI UI/UX training.", ar: "نحو ثلاثين شاشة للمشتري والبائع أثناء تدريب UI/UX في المعهد القومي للاتصالات." } },
      { title: { en: "Review it and design it again", ar: "المراجعة وإعادة التصميم" },
        body: { en: "I listed what confused people in version one and reduced it to 17 screens built from one style guide.", ar: "حصرت ما يربك المستخدم في النسخة الأولى، واختصرتها إلى 17 شاشة مبنية على دليل تصميم واحد." } },
    ],
    challenges: [
      { problem: { en: "Comparing shops was the main idea, but no screen made it obvious.", ar: "كانت مقارنة المحلات هي الفكرة الأساسية، لكن لم تكن هناك شاشة توضحها." },
        solution: { en: "One Compare offers screen shows price, grade, distance and stock for each shop, with a bar that shows how prices relate.", ar: "شاشة واحدة لمقارنة العروض توضّح السعر ونوع القطعة والمسافة والمخزون لكل محل، مع شريط يبيّن الفرق بين الأسعار." } },
      { problem: { en: "Nothing answered the question \"Will this fit my car?\"", ar: "لم تكن هناك إجابة عن سؤال: هل تناسب هذه القطعة سيارتي؟" },
        solution: { en: "A green Fits your car message follows the user through search, scan results and comparison.", ar: "رسالة خضراء تؤكد توافق القطعة ترافق المستخدم في البحث ونتيجة التصوير والمقارنة." } },
      { problem: { en: "Mixed fonts, two logos and three currencies made it feel like several apps.", ar: "خطوط مختلفة وشعاران وثلاث عملات جعلته يبدو كأنه عدة تطبيقات." },
        solution: { en: "One typeface for Arabic and English, one logo, Egyptian pounds everywhere, and cash on delivery as the first payment option.", ar: "خط واحد للعربية والإنجليزية، وشعار واحد، والجنيه المصري في كل الشاشات، والدفع عند الاستلام كأول خيار." } },
    ],
    gallery: [
      { title: { en: "Version one, in Figma", ar: "النسخة الأولى في Figma" }, layout: "wide", pictures: [
        { src: "/work/pharox/v1-1.webp", width: 1182, height: 501, alt: { en: "First version: featured products and product details", ar: "النسخة الأولى: المنتجات المميزة وتفاصيل المنتج" } },
        { src: "/work/pharox/v1-3.webp", width: 1252, height: 552, alt: { en: "First version: payment and order review", ar: "النسخة الأولى: الدفع ومراجعة الطلب" } },
      ] },
      { title: { en: "Version two: finding and comparing", ar: "النسخة الثانية: البحث والمقارنة" }, layout: "phones", pictures: [
        pharox("05-home", "Home", "الرئيسية"),
        pharox("06-scan-a-part-ai", "Scan a part", "تصوير القطعة"),
        pharox("07-ai-result", "Scan result", "نتيجة التصوير"),
        pharox("08-search-results", "Search results", "نتائج البحث"),
        pharox("09-compare-offers", "Compare offers", "مقارنة العروض"),
        pharox("10-request-a-part", "Request a part", "طلب قطعة"),
      ] },
      { title: { en: "Version two: buying and selling", ar: "النسخة الثانية: الشراء والبيع" }, layout: "phones", pictures: [
        pharox("11-cart", "Cart", "السلة"),
        pharox("12-checkout", "Checkout", "إتمام الطلب"),
        pharox("13-order-placed", "Order placed", "تأكيد الطلب"),
        pharox("15-dashboard", "Seller dashboard", "لوحة البائع"),
        pharox("16-add-a-part", "Add a part", "إضافة قطعة"),
        pharox("17-part-requests", "Part requests", "طلبات القطع"),
      ] },
    ],
    outcome: {
      en: "A style guide, 17 screens, and a clickable prototype you can try on a phone or computer, built with AI assistance. A driver can order a part or ask the shops for one, and a shop can answer. It is still a concept with sample data, and has not been tested with real shops yet.",
      ar: "دليل تصميم و17 شاشة ونموذج تفاعلي يمكنك تجربته على الهاتف أو الكمبيوتر، بُني بمساعدة الذكاء الاصطناعي. يستطيع السائق طلب قطعة أو سؤال المحلات عنها، ويستطيع المحل الرد عليه. لا يزال المشروع تصورًا ببيانات تجريبية، ولم يُختبر مع محلات حقيقية بعد.",
    },
  },
  {
    slug: "zara-redesign",
    title: "Zara redesign",
    status: "design",
    kind: { en: "Team project at NTI", ar: "مشروع فريق في NTI" },
    year: "2026",
    summary: {
      en: "A UX case study on helping shoppers find, read and buy faster without losing Zara's quiet look.",
      ar: "دراسة حالة UX لمساعدة المتسوّقين على الوصول والقراءة والشراء أسرع، مع الحفاظ على هدوء هوية Zara.",
    },
    role: { en: "UX/UI designer in a team", ar: "مصمّم UX/UI ضمن فريق" },
    tools: ["Figma", "Persona", "Competitive audit", "Sitemap"],
    links: [
      { label: { en: "See it on Behance", ar: "شاهده على Behance" }, href: "https://www.behance.net/gallery/253175101/Zara-Redesign" },
    ],
    panel: "#4B181C",
    coverLayout: "phones",
    cover: [
      zara("persona-page", 910, 1287, "Persona page from the case study", "صفحة شخصية المستخدم من دراسة الحالة"),
      zara("audit-page", 910, 1287, "Competitive audit page from the case study", "صفحة مراجعة المنافسين من دراسة الحالة"),
    ],
    problem: {
      en: "Zara's website hides its categories behind a menu, splits login into extra steps, and lets large photos push product details off the screen.",
      ar: "يخفي موقع Zara أقسامه خلف قائمة، ويقسّم تسجيل الدخول إلى خطوات زائدة، وتدفع الصور الكبيرة تفاصيل المنتج خارج الشاشة.",
    },
    goal: {
      en: "Keep the premium, editorial feel and remove the friction between seeing a jacket on Instagram and buying it on a work break.",
      ar: "الحفاظ على الطابع الراقي، وإزالة العوائق بين رؤية جاكيت على Instagram وشرائه في استراحة العمل.",
    },
    process: [
      { title: { en: "Empathize", ar: "فهم المستخدم" },
        body: { en: "A persona, Laila, 27, who shops online almost weekly from her phone in Cairo.", ar: "شخصية مستخدم: ليلى، 27 عامًا، تتسوّق من هاتفها في القاهرة كل أسبوع تقريبًا." } },
      { title: { en: "Define", ar: "تحديد المشكلة" },
        body: { en: "Three problem statements taken from an audit of the current site and published UX reviews.", ar: "ثلاث صياغات للمشكلة مأخوذة من مراجعة الموقع الحالي ومن مراجعات UX منشورة." } },
      { title: { en: "Compare", ar: "المقارنة" },
        body: { en: "A feature audit against H&M, ASOS, Shein and Farfetch.", ar: "مراجعة للخصائص مقارنةً بـ H&M وASOS وShein وFarfetch." } },
      { title: { en: "Restructure", ar: "إعادة الهيكلة" },
        body: { en: "A sitemap that brings hidden categories to the surface, then flows for purchase, search, wishlist and login.", ar: "خريطة موقع تُظهر الأقسام المخفية، ثم مسارات للشراء والبحث والمفضلة وتسجيل الدخول." } },
    ],
    challenges: [
      { problem: { en: "Shoppers needed extra steps just to reach a category.", ar: "كان المتسوّق يحتاج إلى خطوات إضافية ليصل إلى قسم." },
        solution: { en: "New, Women, Men and Kids become first-level destinations in the sitemap.", ar: "أصبحت أقسام الجديد والنساء والرجال والأطفال وجهات من المستوى الأول في خريطة الموقع." } },
      { problem: { en: "Signing in interrupted people who were ready to pay.", ar: "كان تسجيل الدخول يقاطع من هو جاهز للدفع." },
        solution: { en: "The purchase flow offers a choice at checkout: log in or continue as a guest.", ar: "يقدّم مسار الشراء خيارًا عند الدفع: تسجيل الدخول أو المتابعة كزائر." } },
    ],
    gallery: [
      { title: { en: "Research and structure", ar: "البحث والهيكلة" }, layout: "wide", pictures: [
        zara("persona", 1241, 1262, "User persona for Laila Farouk", "بطاقة شخصية المستخدم ليلى فاروق"),
        zara("problems", 1241, 1473, "Three problem statements", "صياغات المشكلة الثلاث"),
        zara("audit", 1241, 1157, "Competitive audit table", "جدول مراجعة المنافسين"),
        zara("sitemap", 1241, 964, "Restructured sitemap", "خريطة الموقع بعد إعادة الهيكلة"),
      ] },
    ],
    outcome: {
      en: "The final project of the NTI UI/UX training, published by the team on Behance. It is a study project with no connection to Zara.",
      ar: "المشروع الختامي لتدريب UI/UX في المعهد القومي للاتصالات، ونشره الفريق على Behance. وهو مشروع دراسي لا علاقة له بشركة Zara.",
    },
  },
  {
    slug: "react-portfolio",
    title: "React portfolio",
    status: "live",
    kind: { en: "Personal website", ar: "موقع شخصي" },
    year: "2026",
    summary: {
      en: "My earlier portfolio, built in React and TypeScript with animated sections, a typed hero and a single-page layout.",
      ar: "موقعي الشخصي السابق، مبني بـ React وTypeScript بأقسام متحركة وعنوان يُكتب أمامك وصفحة واحدة متصلة.",
    },
    role: { en: "Content, layout and front-end development", ar: "المحتوى والتخطيط وتطوير الواجهة" },
    tools: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    links: [
      { label: { en: "Open the live site", ar: "افتح الموقع" }, href: "https://portfolio-ahmed-reda-119.vercel.app/" },
      { label: { en: "View the code", ar: "شاهد الكود" }, href: "https://github.com/Ahmedredaa119/portfolio-react-" },
    ],
    credit: {
      en: "Started from Rawan Moustafa's open-source portfolio template, then filled with my own content and projects.",
      ar: "بدأ من قالب موقع شخصي مفتوح المصدر لروان مصطفى، ثم ملأته بمحتواي ومشاريعي.",
    },
    panel: "#0F172A",
    coverLayout: "wide",
    cover: [shot("react-portfolio", "d-hero", "Home screen of the React portfolio with Ahmed's photo and name", "الشاشة الرئيسية لموقع React الشخصي وفيها صورة أحمد واسمه")],
    problem: {
      en: "My first portfolio was one long HTML file. Every new project meant editing markup in several places, and the page felt static next to the sites I was learning to build.",
      ar: "كان موقعي الأول ملف HTML واحدًا طويلًا. كل مشروع جديد كان يعني تعديل الكود في أكثر من مكان، وكانت الصفحة تبدو جامدة مقارنة بالمواقع التي كنت أتعلّم بناءها.",
    },
    goal: {
      en: "Move the site to React, split it into components that are easy to update, and add motion that guides the eye from one section to the next.",
      ar: "نقل الموقع إلى React، وتقسيمه إلى مكوّنات سهلة التحديث، وإضافة حركة توجّه العين من قسم إلى الذي يليه.",
    },
    process: [
      { title: { en: "One component per section", ar: "مكوّن لكل قسم" },
        body: { en: "Hero, About, Experience, Projects, Skills and Contact each live in their own file, so a change stays in one place.", ar: "لكل من الرئيسية والنبذة والخبرات والمشاريع والمهارات والتواصل ملف خاص، فيبقى أي تعديل في مكان واحد." } },
      { title: { en: "Motion on scroll", ar: "حركة مع التمرير" },
        body: { en: "Framer Motion fades each section in when it reaches the screen, and the hero types out the role line.", ar: "يُظهر Framer Motion كل قسم عند وصوله إلى الشاشة، ويكتب العنوان في الرئيسية سطر الدور حرفًا حرفًا." } },
      { title: { en: "Responsive with Tailwind", ar: "تجاوب باستخدام Tailwind" },
        body: { en: "Tailwind breakpoints turn the alternating timeline into a single column and stack the cards on phones.", ar: "تحوّل نقاط التوقف في Tailwind الخط الزمني المتبادل إلى عمود واحد وترتّب البطاقات فوق بعضها على الهاتف." } },
      { title: { en: "Typed and deployed", ar: "مكتوب بـ TypeScript ومنشور" },
        body: { en: "TypeScript catches mistakes while editing, and Vercel publishes every push.", ar: "تلتقط TypeScript الأخطاء أثناء الكتابة، وتنشر Vercel كل تحديث تلقائيًا." } },
    ],
    challenges: [
      { problem: { en: "Animating every section at once made the page feel busy.", ar: "تحريك كل الأقسام معًا جعل الصفحة مزدحمة." },
        solution: { en: "Each section animates once, only when it scrolls into view.", ar: "يتحرك كل قسم مرة واحدة فقط عند ظهوره على الشاشة." } },
      { problem: { en: "A two-sided timeline doesn't fit a phone screen.", ar: "الخط الزمني ذو الجانبين لا يتّسع لشاشة الهاتف." },
        solution: { en: "Below the tablet breakpoint the timeline collapses to one side, with the line at the edge.", ar: "تحت مقاس التابلت يتحول الخط الزمني إلى جانب واحد والخط على الحافة." } },
    ],
    gallery: [
      { title: { en: "On a laptop", ar: "على اللابتوب" }, layout: "wide", pictures: [
        shot("react-portfolio", "d-projects", "Projects section with coloured cards, tech chips and demo links", "قسم المشاريع ببطاقات ملونة وأدوات وروابط"),
        shot("react-portfolio", "d-contact", "Contact section with contact cards and a message form", "قسم التواصل ببطاقات التواصل ونموذج رسالة"),
      ] },
      { title: { en: "On a phone", ar: "على الهاتف" }, layout: "phones", pictures: [
        shot("react-portfolio", "m-hero", "Home screen on a phone", "الشاشة الرئيسية على الهاتف"),
        shot("react-portfolio", "m-projects", "Project cards on a phone", "بطاقات المشاريع على الهاتف"),
        shot("react-portfolio", "m-contact", "Contact section on a phone", "قسم التواصل على الهاتف"),
      ] },
    ],
    outcome: {
      en: "Live on Vercel. The site you are on now replaces it, and its best ideas, like the animated timeline and the code card, carried over here.",
      ar: "منشور على Vercel. الموقع الذي تتصفحه الآن حلّ محلّه، وانتقلت إليه أفضل أفكاره مثل الخط الزمني المتحرك وبطاقة الكود.",
    },
  },
  {
    slug: "html-portfolio",
    title: "HTML portfolio",
    status: "live",
    kind: { en: "Personal website", ar: "موقع شخصي" },
    year: "2026",
    summary: {
      en: "My first portfolio, hand-written in HTML, CSS and JavaScript, with a side menu, a filterable project gallery and a dark mode.",
      ar: "أول موقع شخصي لي، مكتوب يدويًا بـ HTML وCSS وJavaScript، بقائمة جانبية ومعرض مشاريع قابل للتصفية ووضع داكن.",
    },
    role: { en: "Design and front-end development", ar: "التصميم وتطوير الواجهة" },
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap", "Swiper"],
    links: [
      { label: { en: "Open the live site", ar: "افتح الموقع" }, href: "https://ahmedredaa119.github.io/portfolio-front/" },
      { label: { en: "View the code", ar: "شاهد الكود" }, href: "https://github.com/Ahmedredaa119/portfolio-front" },
    ],
    panel: "#0B1220",
    coverLayout: "wide",
    cover: [shot("html-portfolio", "d-hero", "Home screen of the HTML portfolio with a side menu and a desk photo", "الشاشة الرئيسية لموقع HTML الشخصي بقائمة جانبية وصورة مكتب")],
    problem: {
      en: "After my first months of HTML and CSS I had a dozen practice sites scattered across GitHub, and no single place that showed them together.",
      ar: "بعد أشهري الأولى مع HTML وCSS أصبح لديّ عشرات مواقع التدريب متفرقة على GitHub، دون مكان واحد يعرضها معًا.",
    },
    goal: {
      en: "Build one page that introduces me, groups my projects by type and makes it easy to get in touch, using only the tools I knew then.",
      ar: "بناء صفحة واحدة تعرّف بي، وتجمع مشاريعي حسب النوع، وتسهّل التواصل معي، باستخدام الأدوات التي كنت أعرفها وقتها فقط.",
    },
    process: [
      { title: { en: "A fixed side menu", ar: "قائمة جانبية ثابتة" },
        body: { en: "Photo, social links and navigation stay on the left while the content scrolls, and the menu folds away on phones.", ar: "تبقى الصورة وروابط التواصل والتنقل على اليسار أثناء التمرير، وتُطوى القائمة على الهاتف." } },
      { title: { en: "Projects you can filter", ar: "مشاريع قابلة للتصفية" },
        body: { en: "Buttons sort the gallery into landing pages, shops and JavaScript work, and a lightbox opens each screenshot larger.", ar: "تفرز الأزرار المعرض إلى صفحات هبوط ومتاجر وأعمال JavaScript، وتفتح نافذة مكبّرة كل صورة." } },
      { title: { en: "Sliders and typed text", ar: "شرائح ونص يُكتب" },
        body: { en: "Swiper runs the services and certificates sliders. The typing effect in the hero is written by hand in plain JavaScript.", ar: "يشغّل Swiper شرائح الخدمات والشهادات، وتأثير الكتابة في الرئيسية مكتوب يدويًا بـ JavaScript فقط." } },
      { title: { en: "Light and dark", ar: "فاتح وداكن" },
        body: { en: "A toggle switches the whole page between a light and a dark theme.", ar: "زر واحد ينقل الصفحة كلها بين الوضع الفاتح والداكن." } },
    ],
    challenges: [
      { problem: { en: "Many screenshots made the gallery slow to scan.", ar: "كثرة الصور جعلت تصفّح المعرض بطيئًا." },
        solution: { en: "Filters show one type at a time, and each screenshot opens larger only when you click it.", ar: "تعرض الفلاتر نوعًا واحدًا في كل مرة، ولا تكبر الصورة إلا عند الضغط عليها." } },
      { problem: { en: "A side menu takes too much width on a phone.", ar: "القائمة الجانبية تأخذ مساحة كبيرة على الهاتف." },
        solution: { en: "On small screens it hides behind a menu button and slides in when needed.", ar: "على الشاشات الصغيرة تختفي خلف زر القائمة وتنزلق عند الحاجة." } },
    ],
    gallery: [
      { title: { en: "On a laptop", ar: "على اللابتوب" }, layout: "wide", pictures: [
        shot("html-portfolio", "d-portfolio", "Project gallery with filter buttons", "معرض المشاريع بأزرار التصفية"),
        shot("html-portfolio", "d-services", "Services slider and certificates", "شرائح الخدمات والشهادات"),
        shot("html-portfolio", "d-contact", "Contact details, a map and a message form", "بيانات التواصل وخريطة ونموذج رسالة"),
      ] },
      { title: { en: "On a phone", ar: "على الهاتف" }, layout: "phones", pictures: [
        shot("html-portfolio", "m-hero", "Home screen on a phone", "الشاشة الرئيسية على الهاتف"),
        shot("html-portfolio", "m-portfolio", "Project gallery on a phone", "معرض المشاريع على الهاتف"),
        shot("html-portfolio", "m-services", "Services slider on a phone", "شرائح الخدمات على الهاتف"),
      ] },
    ],
    outcome: {
      en: "Live on GitHub Pages. It was my first complete website, and the reason I moved on to React.",
      ar: "منشور على GitHub Pages. كان أول موقع كامل أبنيه، والسبب الذي دفعني للانتقال إلى React.",
    },
  },
];

export const findCase = (slug: string) => work.find((item) => item.slug === slug);
