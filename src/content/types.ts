export const languages = ["en", "ar"] as const;
export type Lang = (typeof languages)[number];

/** Every visible string exists in both languages. */
export type Text = Record<Lang, string>;

export type Picture = {
  /** Path inside /public */
  src: string;
  width: number;
  height: number;
  alt: Text;
};

export type CaseStatus = "live" | "design" | "progress" | "academic";

export type CaseStudy = {
  slug: string;
  title: string;
  status: CaseStatus;
  kind: Text;
  year: string;
  /** One sentence for the home page card. */
  summary: Text;
  role: Text;
  tools: string[];
  links: { label: Text; href: string }[];
  /** Who the starting template or tutorial came from, when there was one. */
  credit?: Text;
  /** Background behind the cover images on the home page and case page. */
  panel: string;
  /** "wide" = one landscape screenshot, "phones" = row of portrait screens. */
  coverLayout: "wide" | "phones";
  cover: Picture[];
  problem: Text;
  goal: Text;
  process: { title: Text; body: Text }[];
  challenges: { problem: Text; solution: Text }[];
  gallery: { title: Text; note?: Text; layout: "wide" | "phones"; pictures: Picture[] }[];
  outcome: Text;
};

export type PracticeType = "food" | "shop" | "media" | "fitness" | "travel";

export type PracticeBuild = {
  title: Text;
  /** One or two sentences shown when the picture is opened. */
  about: Text;
  type: PracticeType;
  image: string;
  tools: string[];
  live: string;
  code: string;
  /** Original tutorial or template author, when known. */
  credit?: string;
};

export type Certificate = {
  id: string;
  title: Text;
  issuer: Text;
  date: Text;
  detail?: Text;
  group: "training" | "course";
  width: number;
  height: number;
};
