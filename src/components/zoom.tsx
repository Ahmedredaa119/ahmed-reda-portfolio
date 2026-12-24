"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import type { Lang, Picture } from "@/content/types";
import { ui } from "@/content/ui";

type ZoomProps = { picture: Picture; lang: Lang; sizes: string; caption?: string; pdf?: string; label?: string; children?: ReactNode };

/** A picture that opens full size in a dialog. Escape, the button and the backdrop all close it. */
export function Zoom({ picture, lang, sizes, caption, pdf, label, children }: ZoomProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const alt = picture.alt[lang];
  const close = () => dialog.current?.close();
  return (
    <>
      <button type="button" className="zoom" onClick={() => dialog.current?.showModal()} aria-label={label ?? `${ui.enlarge[lang]}: ${alt}`}>
        <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes={sizes} />
        {children}
      </button>
      <dialog ref={dialog} className="lightbox" aria-label={caption ?? alt} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className="lightbox-bar">
          <p>{caption ?? alt}</p>
          {pdf && <a className="button quiet" href={pdf} target="_blank" rel="noreferrer">{ui.openPdf[lang]}</a>}
          <button type="button" className="button quiet" onClick={close}>{ui.close[lang]}</button>
        </div>
        <Image src={picture.src} alt={alt} width={picture.width} height={picture.height} sizes="92vw" />
      </dialog>
    </>
  );
}
