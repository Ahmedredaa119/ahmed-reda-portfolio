import { featuredRepos } from "@/content/github";
import { profile } from "@/content/profile";

export type Repo = { name: string; url: string; description: string; language: string | null; updated: string; stars: number; homepage: string | null };
export type Day = { date: string; count: number; level: number };
export type GitHubActivity = {
  total: number;
  weeks: (Day | null)[][];
  activeDays: number;
  longestStreak: number;
  bestDay: Day | null;
  repoCount: number;
  stars: number;
  languages: { name: string; count: number }[];
  featured: Repo[];
};

type ApiRepo = { name: string; html_url: string; description: string | null; language: string | null; pushed_at: string; fork: boolean; stargazers_count: number; homepage: string | null };

/** Refresh GitHub data at most every six hours. */
const refresh = { next: { revalidate: 21600 } };
const headers: HeadersInit = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};

/** Reads the public contribution calendar, the same one shown on the GitHub profile. */
async function getCalendar() {
  const response = await fetch(`https://github.com/users/${profile.githubUser}/contributions`, { ...refresh, signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`GitHub calendar answered ${response.status}`);
  const html = await response.text();
  const counts = new Map<string, number>();
  for (const [, id, label] of html.matchAll(/for="(contribution-day-component-\d+-\d+)"[^>]*>([^<]*)/g)) {
    counts.set(id, Number(label.match(/^(\d+) contributions?/)?.[1] ?? 0));
  }
  const weeks: (Day | null)[][] = [];
  for (const [, date, id, row, column, level] of html.matchAll(/data-date="([\d-]+)" id="(contribution-day-component-(\d+)-(\d+))" data-level="(\d)"/g)) {
    const week = (weeks[Number(column)] ??= Array<Day | null>(7).fill(null));
    week[Number(row)] = { date, count: counts.get(id) ?? 0, level: Number(level) };
  }
  const total = Number(html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/)?.[1].replace(/,/g, "") ?? NaN);
  if (!weeks.length || Number.isNaN(total)) throw new Error("GitHub calendar had an unexpected format");
  return { total, weeks };
}

async function getRepos(): Promise<ApiRepo[]> {
  const response = await fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`, { ...refresh, headers, signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`GitHub repos answered ${response.status}`);
  return response.json();
}

/** Contribution calendar, totals and featured repositories. Returns null when GitHub can't be reached, and the section hides. */
export async function getGitHubActivity(): Promise<GitHubActivity | null> {
  try {
    const [{ total, weeks }, repos] = await Promise.all([getCalendar(), getRepos().catch(() => [] as ApiRepo[])]);
    const days = weeks.flat().filter((day): day is Day => day !== null);
    let longestStreak = 0;
    let run = 0;
    for (const day of days) {
      run = day.count > 0 ? run + 1 : 0;
      longestStreak = Math.max(longestStreak, run);
    }
    const bestDay = days.reduce<Day | null>((best, day) => (day.count > (best?.count ?? 0) ? day : best), null);
    const own = repos.filter((repo) => !repo.fork);
    const tally = new Map<string, number>();
    for (const repo of own) if (repo.language) tally.set(repo.language, (tally.get(repo.language) ?? 0) + 1);
    const featured = featuredRepos
      .map((name) => own.find((repo) => repo.name === name))
      .filter((repo): repo is ApiRepo => Boolean(repo))
      .map((repo) => ({ name: repo.name, url: repo.html_url, description: repo.description ?? "", language: repo.language, updated: repo.pushed_at, stars: repo.stargazers_count, homepage: repo.homepage || null }));
    return {
      total, weeks,
      activeDays: days.filter((day) => day.count > 0).length,
      longestStreak, bestDay,
      repoCount: own.length,
      stars: own.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      languages: [...tally].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
      featured,
    };
  } catch (error) {
    console.warn("Could not load GitHub activity:", error);
    return null;
  }
}
