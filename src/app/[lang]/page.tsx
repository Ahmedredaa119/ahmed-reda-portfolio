import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { GitHubActivity } from "@/components/github-activity";
import { Icon } from "@/components/icons";
import { PracticeGrid } from "@/components/practice-grid";
import { Stage } from "@/components/stage";
import { WorkShowcase } from "@/components/work-showcase";
import { Zoom } from "@/components/zoom";
import { certificates } from "@/content/certificates";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { education, experience } from "@/content/timeline";
import type { Certificate } from "@/content/types";
import { certificateGroups, ui } from "@/content/ui";
import { work } from "@/content/work";
import { getGitHubActivity } from "@/lib/github";
import { isLang, siteUrl } from "@/lib/site";

/** Colours one value of the About code card: strings, numbers and arrays of strings. */
function CodeValue({ value }: { value: string }) {
  if (value.startsWith("[")) {
    const parts = value.slice(1, -1).split(", ");
    if (value.length <= 50) return <>[{parts.map((part, index) => <span key={part}>{index > 0 && ", "}<span className="tk-str">{part}</span></span>)}]</>;
    return <>[{"\n"}{parts.map((part, index) => <span key={part}>{"    "}<span className="tk-str">{part}</span>{index < parts.length - 1 && ","}{"\n"}</span>)}{"  "}]</>;
  }
  return <span className={value.startsWith('"') ? "tk-str" : "tk-num"}>{value}</span>;
}

/** Delay steps for the staggered entrance of list items. */
const step = (index: number) => ({ "--i": index }) as CSSProperties;

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const github = await getGitHubActivity();
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: "Ahmed Reda", alternateName: "أحمد رضا",
    jobTitle: profile.role.en, url: siteUrl, image: `${siteUrl}/hero/ahmed-cutout.webp`, sameAs: [profile.github, profile.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "Mansoura", addressCountry: "EG" },
  };
  const pharox = work.find((item) => item.slug === "pharox");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />

      <section className="hero wrap" id="home">
        <div className="hero-text">
          <p className="available"><span className="dot" />{profile.availability[lang]}</p>
          <h1><span className="hi">{ui.hi[lang]}</span> {profile.name[lang]}</h1>
          <p className="hero-role">{profile.role[lang]}</p>
          <p className="hero-line">{profile.headline[lang]}</p>
          <p className="actions">
            <Link className="button" href="#work">{ui.seeWork[lang]} <Icon name="arrow" /></Link>
            <a className="button quiet" href={profile.cv} download><Icon name="download" />{ui.downloadCv[lang]}</a>
          </p>
          <p className="socials" aria-label={ui.findMe[lang]}>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-channel="github"><Icon name="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-channel="linkedin"><Icon name="linkedin" /></a>
            <a href={`https://wa.me/${profile.phone.slice(1)}`} target="_blank" rel="noreferrer" aria-label={ui.whatsapp[lang]} data-channel="whatsapp"><Icon name="whatsapp" /></a>
            <a href={`mailto:${profile.email}`} aria-label={ui.email[lang]} data-channel="email"><Icon name="mail" /></a>
          </p>
        </div>
        <div className="portrait">
          <div className="portrait-ring" aria-hidden="true" />
          <div className="portrait-frame">
            <Image src="/hero/ahmed-cutout.webp" alt={ui.heroPortrait[lang]} width={645} height={756} sizes="(max-width: 900px) 78vw, 36vw" preload />
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap">
          <div className="section-head center" data-reveal>
            <h2>{ui.aboutTitle[lang]}</h2>
            <span className="rule" aria-hidden="true" />
          </div>
          <div className="about">
            <div className="about-text" data-reveal>
              <p className="kicker">{ui.aboutKicker[lang]}</p>
              {profile.about.map((paragraph) => <p key={paragraph.en}>{paragraph[lang]}</p>)}
              <dl className="facts">
                <div><dt><Icon name="pin" />{ui.location[lang]}</dt><dd>{profile.location[lang]}</dd></div>
                <div><dt><Icon name="code" />{ui.startedCoding[lang]}</dt><dd>2025</dd></div>
                <div><dt><Icon name="globe" />{ui.liveSites[lang]}</dt><dd>13</dd></div>
              </dl>
            </div>
            <figure className="code-card" dir="ltr" lang="en" aria-label={ui.codeCardLabel[lang]} data-reveal style={step(1)}>
              <p className="code-dots" aria-hidden="true"><span /><span /><span /><em>ahmed.ts</em></p>
              <pre><code>
                <span className="code-line"><span className="tk-key">const</span> <span className="tk-var">ahmed</span>: <span className="tk-type">Developer</span> = {"{"}{"\n"}</span>
                {profile.codeCard.map(([key, value]) => (
                  <span key={key} className="code-line">{"  "}<span className="tk-prop">{key}</span>: <CodeValue value={value} />,{"\n"}</span>
                ))}
                <span className="code-line">{"};"}<span className="code-cursor" aria-hidden="true" /></span>
              </code></pre>
            </figure>
          </div>

          <div className="langs" data-reveal>
            <h3 className="sub-head"><Icon name="languages" />{ui.languages[lang]}</h3>
            <ul>
              {profile.languageLevels.map((item, index) => (
                <li key={item.name.en} className="lang" style={{ ...step(index), "--level": item.step / 6 } as CSSProperties}>
                  <p><strong>{item.name[lang]}</strong><span>{item.level[lang]}</span></p>
                  <span className="lang-bar" role="img" aria-label={`${item.name[lang]}: ${item.level[lang]}`}><i /></span>
                </li>
              ))}
            </ul>
          </div>

          <div className="section-head center skills-head" id="skills" data-reveal>
            <h3>{ui.skillsTitle[lang]}</h3>
            <p>{ui.skillsIntro[lang]}</p>
          </div>
          <ul className="skills">
            {skills.map((group, index) => (
              <li key={group.title.en} className={`skill tone-${group.tone}`} data-reveal style={step(index)}>
                <div className="skill-top">
                  <Icon name={group.icon} className="skill-icon" />
                  <h4>{group.title[lang]}</h4>
                  <span className="skill-count">{group.items.length}</span>
                </div>
                <ul className="chips" dir="ltr">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <p className="skill-proof"><Icon name="check" /><span>{group.proof[lang]}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tint" id="experience">
        <div className="wrap">
          <div className="section-head center" data-reveal>
            <h2>{ui.experienceTitle[lang]}</h2>
            <span className="rule" aria-hidden="true" />
          </div>
          <ol className="timeline">
            {experience.map((entry, index) => (
              <li key={entry.title.en} className="stop" data-reveal data-current={entry.current || undefined}>
                <span className="stop-dot" aria-hidden="true" />
                <article className="stop-card">
                  {entry.current && <span className="stop-now"><span className="dot" />{ui.now[lang]}</span>}
                  <h3>{entry.title[lang]}</h3>
                  <p className="stop-place">{entry.place[lang]}</p>
                  <p className="stop-meta"><Icon name="calendar" />{entry.when[lang]}</p>
                  <ul className="points">
                    {entry.points.map((point, pointIndex) => <li key={point.en} style={step(index % 2 + pointIndex + 1)}>{point[lang]}</li>)}
                  </ul>
                </article>
              </li>
            ))}
          </ol>

          <h3 className="sub-head" data-reveal>{ui.educationTitle[lang]}</h3>
          <ul className="education">
            {education.map((entry, index) => (
              <li key={entry.detail.en} className="edu" data-icon={entry.icon} data-reveal style={step(index % 3)}>
                <Icon name={entry.icon} className="edu-icon" />
                <h4>{entry.title[lang]}</h4>
                <p className="edu-detail">{entry.detail[lang]}</p>
                <p className="where"><Icon name="pin" />{entry.place[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="work">
        <div className="wrap">
          <div className="section-head center" data-reveal>
            <h2>{ui.workTitle[lang]}</h2>
            <span className="rule" aria-hidden="true" />
            <p>{ui.workIntro[lang]}</p>
          </div>
          <WorkShowcase items={work} lang={lang} />
        </div>
      </section>

      {pharox && (
        <section className="section" id="process">
          <div className="wrap process" data-reveal>
            <div className="process-text">
              <h2>{ui.processTitle[lang]}</h2>
              <p>{ui.processIntro[lang]}</p>
              <Link className="button quiet" href={`/${lang}/work/${pharox.slug}`}>{ui.processLink[lang]} <Icon name="arrow" /></Link>
            </div>
            <Stage lang={lang} />
          </div>
        </section>
      )}

      <section className="section" id="practice">
        <div className="wrap">
          <div className="section-head center" data-reveal>
            <h2>{ui.practiceTitle[lang]}</h2>
            <span className="rule" aria-hidden="true" />
            <p>{ui.practiceIntro[lang]}</p>
          </div>
          <PracticeGrid lang={lang} />
        </div>
      </section>

      <section className="section" id="certificates">
        <div className="wrap">
          <div className="section-head center" data-reveal>
            <h2>{ui.certificatesTitle[lang]}</h2>
            <span className="rule" aria-hidden="true" />
          </div>
          {(["training", "course"] satisfies Certificate["group"][]).map((group) => (
            <div key={group} className="cert-group">
              <h3 className="sub-head">{certificateGroups[group][lang]}</h3>
              <ul className="certs">
                {certificates.filter((item) => item.group === group).map((item, index) => (
                  <li key={item.id} data-reveal style={step(index % 5)}>
                    <Zoom lang={lang} sizes="(max-width: 700px) 46vw, 260px" pdf={`/certificates/${item.id}.pdf`} caption={`${item.title[lang]}, ${item.issuer[lang]}`}
                      label={`${ui.openCertificate[lang]}: ${item.title[lang]}`}
                      picture={{ src: `/certificates/${item.id}.webp`, width: item.width, height: item.height, alt: item.title }} />
                    <h4>{item.title[lang]}</h4>
                    <p>{item.issuer[lang]}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {github && (
        <section className="section tint" id="github">
          <div className="wrap">
            <div className="section-head center" data-reveal>
              <h2>{ui.githubTitle[lang]}</h2>
              <span className="rule" aria-hidden="true" />
              <p>{ui.githubIntro[lang]}</p>
            </div>
            <GitHubActivity data={github} lang={lang} />
          </div>
        </section>
      )}
    </>
  );
}
