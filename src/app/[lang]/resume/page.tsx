import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Icon, type IconName } from "@/components/icons";
import { PrintButton } from "@/components/print-button";
import { certificates } from "@/content/certificates";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { education, experience } from "@/content/timeline";
import { certificateGroups, ui } from "@/content/ui";
import { work } from "@/content/work";
import { alternates, isLang } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/resume">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: ui.nav.resume[lang], alternates: { canonical: `/${lang}/resume`, ...alternates("/resume") } };
}

const step = (index: number) => ({ "--i": index }) as CSSProperties;

/** Picks an icon for a project link from where it points. */
const linkIcon = (href: string): IconName => (href.includes("github.com") ? "github" : "external");

export default async function ResumePage({ params }: PageProps<"/[lang]/resume">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const text = ui.resume;
  const contacts: { icon: IconName; label: string; href: string; channel: string }[] = [
    { icon: "mail", label: ui.email[lang], href: `mailto:${profile.email}`, channel: "email" },
    { icon: "whatsapp", label: ui.whatsapp[lang], href: `https://wa.me/${profile.phone.slice(1)}`, channel: "whatsapp" },
    { icon: "linkedin", label: "LinkedIn", href: profile.linkedin, channel: "linkedin" },
    { icon: "github", label: "GitHub", href: profile.github, channel: "github" },
  ];

  return (
    <article className="wrap resume">
      <header className="resume-head" data-reveal>
        <div className="resume-photo"><Image src="/hero/ahmed-cutout.webp" alt={ui.heroPortrait[lang]} width={645} height={756} sizes="9rem" /></div>
        <div className="resume-id">
          <h1>{profile.name[lang]}</h1>
          <p className="resume-role">{profile.role[lang]}</p>
          <p className="resume-place"><Icon name="pin" />{profile.location[lang]}</p>
        </div>
        <div className="resume-tools">
          <ul className="resume-contacts" aria-label={text.contact[lang]}>
            {contacts.map((item) => (
              <li key={item.channel}>
                <a href={item.href} data-channel={item.channel} aria-label={item.label} title={item.label} {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                  <Icon name={item.icon} />
                </a>
              </li>
            ))}
          </ul>
          <p className="actions no-print">
            <a className="button" href={profile.cv} download><Icon name="download" />{text.download[lang]}</a>
            <PrintButton label={text.print[lang]} />
          </p>
        </div>
      </header>

      <div className="resume-grid">
        <div className="resume-main">
          <section className="resume-card" data-reveal>
            <h2><Icon name="user" />{ui.aboutTitle[lang]}</h2>
            {profile.about.map((paragraph) => <p key={paragraph.en}>{paragraph[lang]}</p>)}
          </section>

          <section className="resume-card" data-reveal>
            <h2><Icon name="training" />{ui.experienceTitle[lang]}</h2>
            <ol className="resume-timeline">
              {experience.map((entry) => (
                <li key={entry.title.en}>
                  <p className="resume-when">{entry.when[lang]}</p>
                  <h3>{entry.title[lang]}</h3>
                  <p className="resume-org">{entry.place[lang]}</p>
                  <ul className="resume-points">{entry.points.map((point) => <li key={point.en}>{point[lang]}</li>)}</ul>
                </li>
              ))}
            </ol>
          </section>

          <section className="resume-card" data-reveal>
            <h2><Icon name="folder" />{text.projects[lang]}</h2>
            <ul className="resume-projects">
              {work.map((item, index) => (
                <li key={item.slug} style={step(index)}>
                  <div className="resume-project-top">
                    <h3><bdi>{item.title}</bdi></h3>
                    <span className="resume-year">{item.year}</span>
                  </div>
                  <p>{item.summary[lang]}</p>
                  <ul className="chips" dir="ltr">{item.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                  <p className="resume-links">
                    <Link href={`/${lang}/work/${item.slug}`} aria-label={`${text.caseStudy[lang]}: ${item.title}`} title={text.caseStudy[lang]}><Icon name="file" /></Link>
                    {item.links.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer" aria-label={`${link.label[lang]}: ${item.title}`} title={link.label[lang]}>
                        <Icon name={linkIcon(link.href)} />
                      </a>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-card" data-reveal>
            <h2><Icon name="degree" />{ui.educationTitle[lang]}</h2>
            <ul className="resume-edu">
              {education.map((entry) => (
                <li key={entry.detail.en} data-icon={entry.icon}>
                  <Icon name={entry.icon} className="resume-edu-icon" />
                  <div><h3>{entry.detail[lang]}</h3><p>{entry.title[lang]}</p></div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="resume-side">
          <section className="resume-card" data-reveal>
            <h2><Icon name="code" />{text.skills[lang]}</h2>
            {skills.map((group) => (
              <div key={group.title.en} className={`resume-skill tone-${group.tone}`}>
                <h3><Icon name={group.icon} />{group.title[lang]}</h3>
                <ul className="chips" dir="ltr">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </section>

          <section className="resume-card langs-mini" data-reveal>
            <h2><Icon name="languages" />{ui.languages[lang]}</h2>
            <ul>
              {profile.languageLevels.map((item) => (
                <li key={item.name.en} style={{ "--level": item.step / 6 } as CSSProperties}>
                  <p><strong>{item.name[lang]}</strong><span>{item.level[lang]}</span></p>
                  <span className="lang-bar" aria-hidden="true"><i /></span>
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-card" data-reveal>
            <h2><Icon name="event" />{ui.certificatesTitle[lang]}</h2>
            {(["training", "course"] as const).map((group) => (
              <div key={group} className="resume-certs">
                <h3>{certificateGroups[group][lang]}</h3>
                <ul>
                  {certificates.filter((item) => item.group === group).map((item) => (
                    <li key={item.id}>
                      <Icon name="check" />
                      <span><strong>{item.title[lang]}</strong><span>{item.issuer[lang]}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </article>
  );
}
