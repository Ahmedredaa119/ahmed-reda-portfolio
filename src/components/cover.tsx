import Image from "next/image";
import { ViewTransition } from "react";
import type { CaseStudy, Lang } from "@/content/types";

/** The coloured panel that morphs from the home page card into the case study header. */
export function Cover({ item, lang, large = false }: { item: CaseStudy; lang: Lang; large?: boolean }) {
  const sizes = item.coverLayout === "phones" ? "(max-width: 900px) 42vw, 22vw" : "(max-width: 900px) 100vw, 1200px";
  return (
    <ViewTransition name={`cover-${item.slug}`}>
      <div className={`cover cover-${item.coverLayout}`} style={{ backgroundColor: item.panel }}>
        {item.cover.map((picture) => (
          <Image key={picture.src} src={picture.src} className={item.coverLayout === "phones" ? (picture.height / picture.width > 1.8 ? "screen" : "page") : undefined} alt={picture.alt[lang]} width={picture.width} height={picture.height} sizes={sizes} preload={large} />
        ))}
      </div>
    </ViewTransition>
  );
}
