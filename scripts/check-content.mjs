// Checks that every file the content mentions exists, and that every text has both languages.
// Run it after adding a project or certificate: npm run check
import { existsSync } from "node:fs";
import { certificates } from "../src/content/certificates.ts";
import { practice } from "../src/content/practice.ts";
import { profile } from "../src/content/profile.ts";
import { skills } from "../src/content/skills.ts";
import { education, experience } from "../src/content/timeline.ts";
import { work } from "../src/content/work.ts";

const problems = [];
const requireFile = (path) => {
  if (!existsSync(new URL(`../public${path}`, import.meta.url))) problems.push(`Missing file: public${path}`);
};

const walk = (value, trail) => {
  if (!value || typeof value !== "object") return;
  if ("en" in value || "ar" in value) {
    for (const lang of ["en", "ar"]) if (!value[lang]?.trim()) problems.push(`Missing ${lang} text: ${trail}`);
  }
  if (typeof value.src === "string") requireFile(value.src);
  for (const [key, child] of Object.entries(value)) walk(child, `${trail}.${key}`);
};

walk({ profile, skills, experience, education, work, practice, certificates }, "content");
practice.forEach((item) => requireFile(item.image));
certificates.forEach((item) => ["webp", "pdf"].forEach((type) => requireFile(`/certificates/${item.id}.${type}`)));
requireFile(profile.cv);
if (new Set(work.map((item) => item.slug)).size !== work.length) problems.push("Two projects share the same slug");

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`All good: ${work.length} case studies, ${practice.length} practice builds, ${certificates.length} certificates.`);
