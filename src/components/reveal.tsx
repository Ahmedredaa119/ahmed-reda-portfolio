"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view. Anything marked data-reveal starts hidden
 * only when scripts run (see the "js" class in the layout), so the page still reads without them.
 * It checks positions on scroll instead of using IntersectionObserver, so a fast fling past a
 * section can never leave it hidden.
 */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const line = window.innerHeight * 0.92;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])").forEach((item) => {
        if (item.getBoundingClientRect().top < line) item.setAttribute("data-shown", "");
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);
  return null;
}
