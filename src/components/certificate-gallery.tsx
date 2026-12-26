"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { certificates } from "@/content/certificates";
import type { Lang } from "@/content/types";
import { ui } from "@/content/ui";
import { Icon } from "./icons";
import { Swipe } from "./swipe";

/** Certificates in a swipe row. Opening one shows it large, with Previous and Next to move through the rest. */
export function CertificateGallery({ lang }: { lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const total = certificates.length;
  // Open the dialog after its content has rendered, so focus lands inside it.
  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);
  const close = () => dialog.current?.close();
  const move = (step: number) => setOpen((index) => (index === null ? index : (index + step + total) % total));
  const onKey = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    move((event.key === "ArrowRight") !== rtl ? 1 : -1);
  };
  const item = open === null ? null : certificates[open];

  return (
    <>
      <Swipe lang={lang} label={ui.certificatesTitle[lang]} mode="always" className="certs">
        {certificates.map((cert, index) => (
          <li key={cert.id} className="cert">
            <button type="button" className="cert-shot" onClick={() => setOpen(index)} aria-label={`${ui.openCertificate[lang]}: ${cert.title[lang]}`}>
              <Image src={`/certificates/${cert.id}.webp`} alt="" width={cert.width} height={cert.height} sizes="(max-width: 640px) 80vw, (max-width: 1080px) 46vw, 380px" />
              <span className="card-zoom"><Icon name="expand" /></span>
            </button>
            <div className="cert-text">
              <h3>{cert.title[lang]}</h3>
              <p>{cert.issuer[lang]}</p>
            </div>
          </li>
        ))}
      </Swipe>

      <dialog ref={dialog} className="lightbox cert-box" aria-label={item?.title[lang]} onKeyDown={onKey}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }} onClose={() => setOpen(null)}>
        {item && open !== null && (
          <>
            <button type="button" className="tool box-close" onClick={close} aria-label={ui.close[lang]}><Icon name="close" /></button>
            <div className="cert-box-main">
              <div className="cert-box-picture">
                <Image key={item.id} src={`/certificates/${item.id}.webp`} alt={item.title[lang]} width={item.width} height={item.height} sizes="(max-width: 800px) 92vw, 640px" />
              </div>
              <div className="cert-box-text">
                <h3>{item.title[lang]}</h3>
                <p className="cert-box-issuer">{item.issuer[lang]}</p>
                <a className="button quiet" href={`/certificates/${item.id}.pdf`} target="_blank" rel="noreferrer"><Icon name="file" />{ui.openPdf[lang]}</a>
              </div>
            </div>
            <div className="cert-box-bar">
              <button type="button" className="button quiet" onClick={() => move(-1)}><Icon name="chevron" />{ui.previous[lang]}</button>
              <p aria-live="polite">{open + 1} {ui.of[lang]} {total}</p>
              <button type="button" className="button quiet cert-box-next" onClick={() => move(1)}>{ui.nextItem[lang]}<Icon name="chevron" /></button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
