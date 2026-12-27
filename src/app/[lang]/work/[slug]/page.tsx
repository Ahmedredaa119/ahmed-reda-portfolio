import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { BackButton } from "@/components/back-button";
import { Cover } from "@/components/cover";
import { Icon } from "@/components/icons";
import { SectionNav } from "@/components/section-nav";
import { Zoom } from "@/components/zoom";
import { statusLabels, ui } from "@/content/ui";
import { findCase, work } from "@/content/work";
import { alternates, isLang } from "@/lib/site";

export const generateStaticParams = () => work.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const item = findCase(slug);
  if (!isLang(lang) || !item) return {};
  const path = `/work/${slug}`;
  return {
    title: item.title,
    description: item.summary[lang],
    alternates: { canonical: `/${lang}${path}`, ...alternates(path) },
    openGraph: { title: item.title, description: item.summary[lang], images: ["/og.png"] },
  };
}

const step = (index: number) => ({ "--i": index }) as CSSProperties;

export default async function CasePage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const item = findCase(slug);
  if (!isLang(lang) || !item) notFound();
  const text = ui.caseStudy;
  const next = work[(work.indexOf(item) + 1) % work.length];
  const sections = [
    { id: "overview", label: text.overview[lang] },
    { id: "process", label: text.process[lang] },
    { id: "challenges", label: text.challenges[lang] },
    { id: "screens", label: text.screens[lang] },
    { id: "outcome", label: text.outcome[lang] },
  ];

  return (
    <article className="case">
      <header className="wrap case-head">
        <BackButton href={`/${lang}#work`} label={ui.back[lang]} />
        <p className="case-kind"><span className="status" data-status={item.status}>{statusLabels[item.status][lang]}</span><span>{item.kind[lang]}</span></p>
        <h1><bdi>{item.title}</bdi></h1>
        <p className="hero-line">{item.summary[lang]}</p>
        <p className="actions">
          {item.links.map((link, index) => (
            <a key={link.href} className={index ? "button quiet" : "button"} href={link.href} target="_blank" rel="noreferrer">
              {link.label[lang]} <Icon name={link.href.includes("github.com") ? "code" : "external"} />
            </a>
          ))}
        </p>
      </header>

      <div className="wrap case-cover">
        <div className="case-window">
          <p className="case-window-bar" aria-hidden="true"><span /><span /><span /></p>
          <Cover item={item} lang={lang} large />
        </div>
      </div>

      <div className="wrap">
        <dl className="case-facts">
          <div data-reveal style={step(0)}><dt><Icon name="user" />{text.role[lang]}</dt><dd>{item.role[lang]}</dd></div>
          <div data-reveal style={step(1)}><dt><Icon name="flag" />{text.status[lang]}</dt><dd>{statusLabels[item.status][lang]}</dd></div>
          <div data-reveal style={step(2)}><dt><Icon name="calendar" />{text.year[lang]}</dt><dd>{item.year}</dd></div>
          <div data-reveal style={step(3)}><dt><Icon name="layers" />{text.tools[lang]}</dt><dd><ul className="chips" dir="ltr">{item.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd></div>
        </dl>
      </div>

      <SectionNav items={sections} label={text.onThisPage[lang]} />

      <section className="wrap case-section" id="overview">
        <h2 className="case-title" data-reveal>{text.overview[lang]}</h2>
        <div className="case-pair">
          <div className="case-card tone-problem" data-reveal style={step(0)}>
            <Icon name="alert" className="case-card-icon" />
            <h3>{text.problem[lang]}</h3>
            <p>{item.problem[lang]}</p>
          </div>
          <div className="case-card tone-goal" data-reveal style={step(1)}>
            <Icon name="target" className="case-card-icon" />
            <h3>{text.goal[lang]}</h3>
            <p>{item.goal[lang]}</p>
          </div>
        </div>
      </section>

      <section className="wrap case-section" id="process">
        <h2 className="case-title" data-reveal>{text.process[lang]}</h2>
        <ol className="steps">
          {item.process.map((entry, index) => (
            <li key={entry.title.en} data-reveal style={step(index)}>
              <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{entry.title[lang]}</h3>
              <p>{entry.body[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap case-section" id="challenges">
        <h2 className="case-title" data-reveal>{text.challenges[lang]}</h2>
        <ul className="challenges">
          {item.challenges.map((entry, index) => (
            <li key={entry.problem.en} data-reveal style={step(index)}>
              <div className="challenge-side">
                <p className="challenge-label"><Icon name="alert" />{text.challenge[lang]}</p>
                <p>{entry.problem[lang]}</p>
              </div>
              <span className="challenge-arrow" aria-hidden="true"><Icon name="back" /></span>
              <div className="challenge-side is-solution">
                <p className="challenge-label"><Icon name="bulb" />{text.solution[lang]}</p>
                <p>{entry.solution[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap case-section" id="screens">
        <h2 className="case-title" data-reveal>{text.screens[lang]}</h2>
        {item.gallery.map((group) => (
          <div key={group.title.en} className="case-gallery" data-reveal>
            <h3><Icon name="image" />{group.title[lang]}</h3>
            <ul className={`gallery gallery-${group.layout}`}>
              {group.pictures.map((picture) => (
                <li key={picture.src}>
                  <Zoom picture={picture} lang={lang} sizes={group.layout === "phones" ? "(max-width: 700px) 45vw, 220px" : "(max-width: 700px) 92vw, 600px"}>
                    <span className="zoom-hint" aria-hidden="true"><Icon name="expand" /></span>
                  </Zoom>
                  <p>{picture.alt[lang]}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="wrap case-section" id="outcome">
        <div className="case-outcome" data-reveal>
          <Icon name="check" className="case-card-icon" />
          <div>
            <h2>{text.outcome[lang]}</h2>
            <p>{item.outcome[lang]}</p>
            {item.credit && <p className="case-credit"><strong>{text.credit[lang]}:</strong> {item.credit[lang]}</p>}
          </div>
        </div>
      </section>

      <BackButton href={`/${lang}#work`} label={ui.back[lang]} floating />
      <nav className="wrap case-next" aria-label={text.next[lang]}>
        <Link href={`/${lang}/work/${next.slug}`} className="next-card">
          <span className="next-text">
            <span className="next-label">{text.next[lang]}</span>
            <strong><bdi>{next.title}</bdi></strong>
            <span className="next-summary">{next.summary[lang]}</span>
          </span>
          <span className="next-cover"><Cover item={next} lang={lang} /></span>
          <span className="next-arrow" aria-hidden="true"><Icon name="arrow" /></span>
        </Link>
      </nav>
    </article>
  );
}
