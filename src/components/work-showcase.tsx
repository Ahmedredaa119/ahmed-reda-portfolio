"use client";

import Link from "next/link";
import { startTransition, useState, ViewTransition } from "react";
import type { CaseStudy, Lang } from "@/content/types";
import { statusLabels, ui } from "@/content/ui";
import { Cover } from "./cover";
import { Icon } from "./icons";
import { Swipe } from "./swipe";

/**
 * One project shown large; the others wait behind "See more"
 * (a grid on wide screens, a swipe row on phones). Choosing a smaller one swaps it into the large spot.
 */
export function WorkShowcase({ items, lang }: { items: CaseStudy[]; lang: Lang }) {
  const [order, setOrder] = useState(() => items.map((item) => item.slug));
  const [more, setMore] = useState(false);
  const [first, ...rest] = order.map((slug) => items.find((item) => item.slug === slug)!);
  const bringUp = (slug: string) => {
    startTransition(() => setOrder((current) => [slug, ...current.filter((other) => other !== slug)]));
    document.getElementById("work")?.scrollIntoView({ block: "start" });
    document.querySelector("#work .work-others")?.scrollTo({ left: 0 });
  };

  return (
    <div className="showcase" data-more={more || undefined}>
      <ViewTransition name="work-featured">
        <article className="featured" aria-live="polite">
          <Link className="featured-cover" href={`/${lang}/work/${first.slug}`} tabIndex={-1} aria-hidden="true">
            <Cover key={first.slug} item={first} lang={lang} />
          </Link>
          <div className="featured-text">
            <p className="status" data-status={first.status}>{statusLabels[first.status][lang]}, {first.year}</p>
            <h3><bdi>{first.title}</bdi></h3>
            <p className="work-summary">{first.summary[lang]}</p>
            <dl className="work-meta">
              <div><dt>{ui.caseStudy.role[lang]}</dt><dd>{first.role[lang]}</dd></div>
            </dl>
            <ul className="chips" dir="ltr">{first.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            <p className="actions">
              <Link className="button" href={`/${lang}/work/${first.slug}`}>{ui.readCase[lang]} <Icon name="arrow" /></Link>
              {first.links[0] && <a className="button quiet" href={first.links[0].href} target="_blank" rel="noreferrer">{first.links[0].label[lang]} <Icon name="external" /></a>}
            </p>
          </div>
        </article>
      </ViewTransition>
      <div className="work-rest" id="work-rest">
        <Swipe lang={lang} label={ui.workTitle[lang]} className="work-others">
          {rest.map((item) => (
            <li key={item.slug}>
              <button type="button" className="work-card" onClick={() => bringUp(item.slug)} aria-label={`${ui.showFirst[lang]}: ${item.title}`}>
                <Cover item={item} lang={lang} />
                <span className="work-card-text">
                  <span className="status" data-status={item.status}>{statusLabels[item.status][lang]}, {item.year}</span>
                  <strong><bdi>{item.title}</bdi></strong>
                  <span className="work-summary">{item.summary[lang]}</span>
                  <span className="work-more">{ui.showFirst[lang]} <Icon name="arrow" /></span>
                </span>
              </button>
            </li>
          ))}
        </Swipe>
      </div>
      <button type="button" className="button quiet see-more" aria-expanded={more} aria-controls="work-rest" onClick={() => {
        if (more) document.getElementById("work")?.scrollIntoView({ block: "start" });
        setMore((value) => !value);
      }}>
        {more ? ui.fewerProjects[lang] : `${ui.moreProjects[lang]} (${rest.length})`}<Icon name="down" />
      </button>
    </div>
  );
}
