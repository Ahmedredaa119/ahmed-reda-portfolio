"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { profile } from "@/content/profile";
import type { Lang } from "@/content/types";
import { ui } from "@/content/ui";
import { LogoMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const other: Lang = lang === "en" ? "ar" : "en";
  const links = [
    { href: `/${lang}#about`, label: ui.nav.about[lang] },
    { href: `/${lang}#experience`, label: ui.nav.experience[lang] },
    { href: `/${lang}#work`, label: ui.nav.work[lang] },
    { href: `/${lang}#certificates`, label: ui.nav.certificates[lang] },
    { href: `/${lang}/resume`, label: ui.nav.resume[lang] },
    { href: `/${lang}#contact`, label: ui.nav.contact[lang] },
  ];
  const closeMenu = () => menu.current?.removeAttribute("open");
  const items = links.map((link) => (
    <li key={link.href}>
      <Link href={link.href} onClick={closeMenu} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>
    </li>
  ));

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link className="brand" href={`/${lang}`} aria-label={profile.name[lang]}><LogoMark /><span className="brand-name">{profile.name[lang]}</span></Link>
        <nav className="nav-wide" aria-label={ui.navLabel[lang]}><ul>{items}</ul></nav>
        <div className="header-tools">
          {/* A full page load on purpose: <html> changes language and direction, and the saved theme is applied again. */}
          <a className="tool" href={pathname.replace(/^\/(en|ar)/, `/${other}`)} hrefLang={other} lang={other}>
            {other === "ar" ? "العربية" : "English"}
          </a>
          <ThemeToggle lang={lang} />
          <details ref={menu} className="nav-small" onKeyDown={(event) => { if (event.key === "Escape") closeMenu(); }}>
            <summary className="tool">{ui.menu[lang]}</summary>
            <nav aria-label={ui.navLabel[lang]}><ul>{items}</ul></nav>
          </details>
        </div>
      </div>
    </header>
  );
}
