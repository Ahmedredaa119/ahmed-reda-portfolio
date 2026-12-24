"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Lang } from "@/content/types";
import { ui } from "@/content/ui";

const screens = ["05-home", "09-compare-offers"];
const sizes = "(max-width: 900px) 40vw, 24vw";

/** The same two PHAROX screens as a wireframe and as finished design, with a handle to compare them. */
export function Stage({ lang }: { lang: Lang }) {
  const [split, setSplit] = useState<number | null>(null);
  const phones = (kind: "wire" | "real") => screens.map((name, index) => (
    <Image key={name} className={`stage-phone stage-phone-${index + 1}`} src={`/hero/${name}-${kind}.webp`} alt="" width={600} height={1298} sizes={sizes} />
  ));

  return (
    <div className="stage" dir="ltr" data-moved={split !== null || undefined} style={split === null ? undefined : ({ "--split": `${split}%` } as CSSProperties)}>
      <div className="stage-layer stage-build">{phones("real")}<span className="stage-tag" lang={lang}>{ui.stage.build[lang]}</span></div>
      <div className="stage-layer stage-design">{phones("wire")}<span className="stage-tag" lang={lang}>{ui.stage.design[lang]}</span></div>
      <div className="stage-line" />
      <div className="stage-knob" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg></div>
      <input type="range" min={0} max={100} value={split ?? 50} onChange={(event) => setSplit(event.target.valueAsNumber)} aria-label={ui.stage.label[lang]} />
    </div>
  );
}
