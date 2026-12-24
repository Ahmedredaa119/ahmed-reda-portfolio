"use client";

import { useEffect, useState } from "react";

/** A sticky row of links to the sections of a long page. The section on screen is highlighted. */
export function SectionNav({ items, label }: { items: { id: string; label: string }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const check = () => {
      const line = window.innerHeight * 0.35;
      let current = items[0]?.id;
      for (const item of items) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top < line) current = item.id;
      }
      setActive(current);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [items]);

  useEffect(() => {
    // Keep the highlighted link visible in the row without moving the page itself.
    const link = document.querySelector<HTMLElement>(`.section-nav [data-id="${active}"]`);
    const row = link?.closest("ul");
    if (link && row) row.scrollTo({ left: link.offsetLeft - row.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="section-nav no-print" aria-label={label}>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} data-id={item.id} aria-current={active === item.id ? "true" : undefined}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
