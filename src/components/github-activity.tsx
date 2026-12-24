import type { CSSProperties } from "react";
import { languageColors } from "@/content/github";
import { profile } from "@/content/profile";
import type { Lang } from "@/content/types";
import { ui } from "@/content/ui";
import type { GitHubActivity as Activity } from "@/lib/github";
import { CountUp, ScrollToEnd } from "./count-up";
import { Icon, type IconName } from "./icons";

/** Live GitHub activity: totals, the contribution calendar in the site's colours, languages and chosen repositories. */
export function GitHubActivity({ data, lang }: { data: Activity; lang: Lang }) {
  const text = ui.github;
  const locale = lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB";
  const month = new Intl.DateTimeFormat(locale, { month: "short" });
  const dayLabel = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" });
  const updated = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" });
  const stats: { icon: IconName; value: number; label: string }[] = [
    { icon: "activity", value: data.total, label: text.contributions[lang] },
    { icon: "calendar", value: data.activeDays, label: text.activeDays[lang] },
    { icon: "flame", value: data.longestStreak, label: text.streak[lang] },
    ...(data.repoCount ? [{ icon: "folder" as IconName, value: data.repoCount, label: text.repos[lang] }] : []),
  ];
  const languageTotal = data.languages.reduce((sum, item) => sum + item.count, 0);
  // Label a week with its month only when the month changes from the week before.
  const monthOf = (week: Activity["weeks"][number]) => { const first = week.find(Boolean); return first ? month.format(new Date(first.date)) : ""; };
  const monthLabels = data.weeks.map((week, index) => (index > 0 && monthOf(week) !== monthOf(data.weeks[index - 1]) ? monthOf(week) : ""));

  return (
    <div className="gh">
      <div className="gh-top" data-reveal>
        <p className="gh-live"><span className="dot" />{text.live[lang]}</p>
        <a className="button quiet" href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" />@{profile.githubUser}</a>
      </div>

      <ul className="gh-stats">
        {stats.map((stat, index) => (
          <li key={stat.label} data-reveal style={{ "--i": index } as CSSProperties}>
            <Icon name={stat.icon} className="gh-stat-icon" />
            <strong><CountUp value={stat.value} /></strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>

      <figure className="gh-calendar" data-reveal>
        <figcaption>
          <span><strong>{data.total}</strong> {text.inLastYear[lang]}</span>
          {data.bestDay && <span className="gh-best">{text.bestDay[lang]}: {dayLabel.format(new Date(data.bestDay.date))} ({data.bestDay.count})</span>}
        </figcaption>
        <ScrollToEnd className="gh-scroll">
          <div className="gh-grid" dir="ltr" role="img" aria-label={`${data.total} ${text.inLastYear[lang]}`}>
            {data.weeks.map((week, column) => {
              const label = monthLabels[column];
              return (
                <div key={column} className="gh-week" style={{ "--c": column } as CSSProperties}>
                  <span className="gh-month" aria-hidden="true">{column < data.weeks.length - 1 ? label : ""}</span>
                  {week.map((day, row) => day
                    ? <span key={row} className="gh-day" data-level={day.level} data-tip={`${day.count} · ${dayLabel.format(new Date(day.date))}`} aria-hidden="true" />
                    : <span key={row} className="gh-day is-empty" aria-hidden="true" />)}
                </div>
              );
            })}
          </div>
        </ScrollToEnd>
        <p className="gh-legend" aria-hidden="true">{text.less[lang]}{[0, 1, 2, 3, 4].map((level) => <span key={level} className="gh-day" data-level={level} />)}{text.more[lang]}</p>
      </figure>

      {data.languages.length > 0 && (
        <div className="gh-langs" data-reveal>
          <h3>{text.languages[lang]}</h3>
          <p className="gh-lang-bar" aria-hidden="true">
            {data.languages.map((item) => <span key={item.name} style={{ width: `${(item.count / languageTotal) * 100}%`, background: languageColors[item.name] ?? "var(--accent)" }} />)}
          </p>
          <ul dir="ltr">
            {data.languages.map((item) => (
              <li key={item.name}><span className="gh-swatch" style={{ background: languageColors[item.name] ?? "var(--accent)" }} />{item.name} <span>{Math.round((item.count / languageTotal) * 100)}%</span></li>
            ))}
          </ul>
        </div>
      )}

      {data.featured.length > 0 && (
        <>
          <h3 className="sub-head gh-repos-title" data-reveal>{text.featured[lang]}</h3>
          <ul className="repos">
            {data.featured.map((repo, index) => (
              <li key={repo.name} dir="ltr" data-reveal style={{ "--i": index % 3 } as CSSProperties}>
                <p className="repo-top"><Icon name="folder" /><a href={repo.url} target="_blank" rel="noreferrer">{repo.name}</a></p>
                <p lang="en" className="repo-about">{repo.description || "—"}</p>
                <p className="repo-meta">
                  {repo.language && <span><span className="gh-swatch" style={{ background: languageColors[repo.language] ?? "var(--accent)" }} />{repo.language}</span>}
                  <span><Icon name="star" />{repo.stars}</span>
                  <span dir="auto">{updated.format(new Date(repo.updated))}</span>
                </p>
                {repo.homepage && <a className="repo-live" href={repo.homepage} target="_blank" rel="noreferrer" aria-label={`${ui.live[lang]}: ${repo.name}`}><Icon name="external" /></a>}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
