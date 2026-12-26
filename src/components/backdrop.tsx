"use client";

import { useEffect, useRef } from "react";

/** A drifting point. z is its depth: near points are bigger, brighter, faster and move more with the scroll. */
type Point = { x: number; y: number; vx: number; vy: number; z: number; phase: number };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };
type Ripple = { x: number; y: number; age: number };

/**
 * The moving background behind every page:
 * - aurora glows that drift and follow the scroll a little, and a faint grid (CSS);
 * - a starfield in three depths with parallax, twinkle and links between nearby stars;
 * - a soft spotlight and a gentle push around the mouse, a ripple on click or tap;
 * - now and then a shooting star.
 * It pauses in a hidden tab and stands still for people who ask for less motion.
 */
export function Backdrop() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = root.current;
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!box || !element || !context) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -9999, y: -9999 };
    let points: Point[] = [];
    let meteors: Meteor[] = [];
    let ripples: Ripple[] = [];
    let width = 0;
    let height = 0;
    let colour = "79, 176, 247";
    let strength = 1;
    let frame = 0;
    let lastScroll = window.scrollY;
    let flow = 0;
    let nextMeteor = performance.now() + 3000;

    const readColour = () => {
      const hex = getComputedStyle(document.documentElement).getPropertyValue("--accent-strong").trim().replace("#", "");
      if (hex.length >= 6) colour = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16)).join(", ");
      strength = document.documentElement.dataset.theme === "light" ? 0.75 : 1;
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const sameWidth = width === window.innerWidth;
      width = window.innerWidth;
      height = window.innerHeight;
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Phones fire resize when the address bar slides away; keep the stars instead of reshuffling them.
      if (sameWidth && points.length) return;
      const count = Math.max(22, Math.min(90, Math.round((width * height) / 14000)));
      points = Array.from({ length: count }, (_, index) => {
        const z = [0.35, 0.65, 1][index % 3];
        return { x: Math.random() * width, y: Math.random() * height, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, z, phase: Math.random() * Math.PI * 2 };
      });
    };

    const rgba = (alpha: number) => `rgba(${colour}, ${Math.max(0, alpha) * strength})`;

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const moving = !still.matches;
      const scroll = window.scrollY;
      if (moving) {
        flow = flow * 0.92 + (scroll - lastScroll) * 0.08;
        lastScroll = scroll;
      }
      box.style.setProperty("--scroll", String(scroll));
      const reach = width < 700 ? 110 : 150;

      // Where each star is drawn: its own position, shifted by the scroll according to its depth.
      const wrapY = (point: Point) => (((point.y - scroll * 0.18 * point.z) % (height + 60)) + height + 60) % (height + 60) - 30;
      const shown = points.map((point) => {
        if (moving) {
          const dx = point.x - pointer.x;
          const dy = wrapY(point) - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 140 && distance > 0) {
            point.x += (dx / distance) * 0.8 * point.z;
            point.y += (dy / distance) * 0.8 * point.z;
          }
          for (const ripple of ripples) {
            const rx = point.x - ripple.x;
            const ry = wrapY(point) - ripple.y;
            const gap = Math.hypot(rx, ry);
            if (gap > 0 && Math.abs(gap - ripple.age * 6) < 30) {
              point.x += (rx / gap) * 2.2 * point.z;
              point.y += (ry / gap) * 2.2 * point.z;
            }
          }
          point.x += point.vx * point.z;
          point.y += point.vy * point.z - flow * 0.04 * point.z;
          if (point.x < -30) point.x = width + 30; else if (point.x > width + 30) point.x = -30;
        }
        return { x: point.x, y: wrapY(point), z: point.z, twinkle: moving ? 0.75 + Math.sin(time / 900 + point.phase) * 0.25 : 1 };
      });

      context.lineWidth = 1;
      for (let a = 0; a < shown.length; a++) {
        for (let b = a + 1; b < shown.length; b++) {
          if (Math.abs(shown[a].z - shown[b].z) > 0.35) continue;
          const distance = Math.hypot(shown[a].x - shown[b].x, shown[a].y - shown[b].y);
          if (distance > reach) continue;
          context.strokeStyle = rgba((1 - distance / reach) * 0.24 * shown[a].z);
          context.beginPath();
          context.moveTo(shown[a].x, shown[a].y);
          context.lineTo(shown[b].x, shown[b].y);
          context.stroke();
        }
        const toPointer = Math.hypot(shown[a].x - pointer.x, shown[a].y - pointer.y);
        if (toPointer < 190) {
          context.strokeStyle = rgba((1 - toPointer / 190) * 0.45 * shown[a].z);
          context.beginPath();
          context.moveTo(shown[a].x, shown[a].y);
          context.lineTo(pointer.x, pointer.y);
          context.stroke();
        }
      }

      for (const star of shown) {
        const radius = 0.6 + star.z * 1.5;
        if (star.z === 1) {
          context.fillStyle = rgba(0.12 * star.twinkle);
          context.beginPath();
          context.arc(star.x, star.y, radius * 3.2, 0, Math.PI * 2);
          context.fill();
        }
        context.fillStyle = rgba((0.35 + star.z * 0.45) * star.twinkle);
        context.beginPath();
        context.arc(star.x, star.y, radius, 0, Math.PI * 2);
        context.fill();
      }

      if (!moving) return;

      ripples = ripples.filter((ripple) => ripple.age < 45);
      for (const ripple of ripples) {
        ripple.age += 1;
        context.strokeStyle = rgba(0.5 * (1 - ripple.age / 45));
        context.lineWidth = 1.5;
        context.beginPath();
        context.arc(ripple.x, ripple.y, ripple.age * 6, 0, Math.PI * 2);
        context.stroke();
      }

      if (time > nextMeteor) {
        const fromLeft = Math.random() > 0.5;
        meteors.push({ x: fromLeft ? Math.random() * width * 0.5 : width * (0.5 + Math.random() * 0.5), y: Math.random() * height * 0.35, vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 4), vy: 3 + Math.random() * 2, life: 1 });
        nextMeteor = time + 5000 + Math.random() * 7000;
      }
      meteors = meteors.filter((meteor) => meteor.life > 0);
      for (const meteor of meteors) {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life -= 0.012;
        const tail = context.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * 14, meteor.y - meteor.vy * 14);
        tail.addColorStop(0, rgba(0.9 * meteor.life));
        tail.addColorStop(1, rgba(0));
        context.strokeStyle = tail;
        context.lineWidth = 1.6;
        context.beginPath();
        context.moveTo(meteor.x, meteor.y);
        context.lineTo(meteor.x - meteor.vx * 14, meteor.y - meteor.vy * 14);
        context.stroke();
        context.fillStyle = rgba(meteor.life);
        context.beginPath();
        context.arc(meteor.x, meteor.y, 1.6, 0, Math.PI * 2);
        context.fill();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = still.matches || document.hidden ? 0 : requestAnimationFrame(loop);
    };
    const start = () => { cancelAnimationFrame(frame); loop(performance.now()); };
    const onResize = () => { resize(); start(); };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      box.style.setProperty("--mx", `${event.clientX}px`);
      box.style.setProperty("--my", `${event.clientY}px`);
      box.dataset.pointer = "";
    };
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999; delete box.dataset.pointer; };
    const onPress = (event: PointerEvent) => { if (!still.matches) ripples.push({ x: event.clientX, y: event.clientY, age: 0 }); };
    const onScroll = () => { if (!frame) draw(performance.now()); };
    const themeWatch = new MutationObserver(() => { readColour(); if (!frame) draw(performance.now()); });

    readColour();
    resize();
    start();
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onPress, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", start);
    still.addEventListener("change", start);
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onPress);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", start);
      still.removeEventListener("change", start);
      themeWatch.disconnect();
    };
  }, []);

  return (
    <div ref={root} className="backdrop" aria-hidden="true">
      <div className="glows">
        <span className="glow glow-1" />
        <span className="glow glow-2" />
        <span className="glow glow-3" />
      </div>
      <span className="spotlight" />
      <canvas ref={canvas} />
    </div>
  );
}
