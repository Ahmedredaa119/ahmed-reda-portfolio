"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { Icon } from "./icons";

/** Remembers the previous page of this visit, so the back button knows whether going back stays on the site. */
export function PathMemory() {
  const pathname = usePathname();
  useEffect(() => {
    const current = sessionStorage.getItem("path-now");
    if (current !== pathname) {
      sessionStorage.setItem("path-before", current ?? "");
      sessionStorage.setItem("path-now", pathname);
    }
  }, [pathname]);
  return null;
}

/**
 * Goes back to the page the visitor came from (keeping their scroll position) when that page is on this site,
 * otherwise opens the fallback link. The floating copy appears after scrolling down.
 */
export function BackButton({ href, label, floating = false }: { href: string; label: string; floating?: boolean }) {
  const router = useRouter();
  const [shown, setShown] = useState(!floating);

  useEffect(() => {
    if (!floating) return;
    const check = () => setShown(window.scrollY > 500);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [floating]);

  const goBack = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (sessionStorage.getItem("path-before")) {
      event.preventDefault();
      router.back();
    }
  };

  return (
    <Link href={href} onClick={goBack} className={floating ? "back-button back-float no-print" : "back-button no-print"}
      data-on={shown ? "" : undefined} aria-hidden={floating && !shown ? true : undefined} tabIndex={floating && !shown ? -1 : undefined}>
      <Icon name="back" />{label}
    </Link>
  );
}
