"use client";

import type { Lang } from "@/content/types";
import { ui } from "@/content/ui";

/** Both icons are rendered and CSS shows the right one, so the server HTML never mismatches. */
export function ThemeToggle({ lang }: { lang: Lang }) {
  const setTheme = (theme: "light" | "dark") => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  };
  return (
    <>
      <button type="button" className="tool icon only-dark" onClick={() => setTheme("light")} aria-label={ui.toLight[lang]} title={ui.toLight[lang]}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8" /></svg>
      </button>
      <button type="button" className="tool icon only-light" onClick={() => setTheme("dark")} aria-label={ui.toDark[lang]} title={ui.toDark[lang]}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.4 8.4 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2Z" /></svg>
      </button>
    </>
  );
}
