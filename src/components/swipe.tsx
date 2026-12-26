"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Lang } from "@/content/types";
import { ui } from "@/content/ui";
import { Icon } from "./icons";

type SwipeProps = {
  lang: Lang;
  /** Names the list for screen readers. */
  label: string;
  /** "phone": a normal grid on wide screens that turns into a swipe row on phones. "always": a swipe row on every screen. */
  mode?: "phone" | "always";
  /** Class of the list itself, so it keeps its grid styles on wide screens. */
  className: string;
  children: ReactNode;
};

/**
 * A list of cards that scrolls sideways with snapping, plus arrows, dots and a swipe hint.
 * Works the same in English and Arabic: positions are measured from the reading side.
 */
export function Swipe({ lang, label, mode = "phone", className, children }: SwipeProps) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);
  const [used, setUsed] = useState(false);
  const align = mode === "phone" ? "center" : "start";

  /** How far each card sits from the spot it snaps to, in reading order. */
  const offsets = useCallback(() => {
    const list = track.current;
    if (!list) return [];
    const box = list.getBoundingClientRect();
    const rtl = getComputedStyle(list).direction === "rtl";
    return Array.from(list.children, (child) => {
      const card = child.getBoundingClientRect();
      if (align === "center") return card.left + card.width / 2 - (box.left + box.width / 2);
      return rtl ? card.right - box.right : card.left - box.left;
    });
  }, [align]);

  const measure = useCallback(() => {
    const list = track.current;
    if (!list || list.children.length === 0) return;
    const first = list.children[0].getBoundingClientRect().width || 1;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const perView = align === "center" ? 1 : Math.max(1, Math.round((list.clientWidth + gap) / (first + gap)));
    const total = Math.max(1, list.children.length - perView + 1);
    setPages(total);
    const atEnd = Math.abs(list.scrollLeft) + list.clientWidth >= list.scrollWidth - 4;
    const distances = offsets().map(Math.abs);
    const nearest = distances.indexOf(Math.min(...distances));
    setActive(atEnd && align === "start" ? total - 1 : Math.min(nearest, total - 1));
  }, [align, offsets]);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    let frame = 0;
    const schedule = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; measure(); }); };
    schedule();
    list.addEventListener("scroll", schedule, { passive: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(list);
    return () => { cancelAnimationFrame(frame); list.removeEventListener("scroll", schedule); resize.disconnect(); };
  }, [measure]);

  const goTo = (index: number) => {
    const list = track.current;
    if (!list) return;
    const target = Math.max(0, Math.min(index, pages - 1));
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: offsets()[target] ?? 0, behavior: smooth ? "smooth" : "auto" });
    setUsed(true);
  };

  const onKey = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.target !== event.currentTarget || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    const forward = (event.key === "ArrowRight") !== (getComputedStyle(event.currentTarget).direction === "rtl");
    goTo(active + (forward ? 1 : -1));
  };

  return (
    <div className="swipe" data-mode={mode} data-used={used || undefined}>
      <ul ref={track} className={`${className} swipe-track`} tabIndex={0} aria-label={label} onKeyDown={onKey} onPointerDown={() => setUsed(true)}>
        {children}
      </ul>
      {pages > 1 && (
        <div className="swipe-bar">
          <button type="button" className="swipe-arrow" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={ui.previous[lang]}><Icon name="chevron" /></button>
          <div className="swipe-dots">
            {Array.from({ length: pages }, (_, index) => (
              <button key={index} type="button" aria-label={`${ui.goTo[lang]} ${index + 1}`} aria-current={index === active || undefined} onClick={() => goTo(index)} />
            ))}
          </div>
          <button type="button" className="swipe-arrow swipe-next" onClick={() => goTo(active + 1)} disabled={active === pages - 1} aria-label={ui.nextItem[lang]}><Icon name="chevron" /></button>
          <p className="visually-hidden" aria-live="polite">{active + 1} {ui.of[lang]} {pages}</p>
        </div>
      )}
      {pages > 1 && <p className="swipe-hint" aria-hidden="true"><span>←</span>{ui.swipe[lang]}<span>→</span></p>}
    </div>
  );
}
