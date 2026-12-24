"use client";

import Image from "next/image";
import { startTransition, useEffect, useRef, useState, ViewTransition } from "react";
import { practice } from "@/content/practice";
import type { Lang, PracticeBuild, PracticeType } from "@/content/types";
import { practiceTypes, ui } from "@/content/ui";
import { Icon } from "./icons";

const types = Object.keys(practiceTypes).filter((type) => practice.some((item) => item.type === type)) as PracticeType[];

export function PracticeGrid({ lang }: { lang: Lang }) {
  const [active, setActive] = useState<PracticeType | "all">("all");
  const [open, setOpen] = useState<PracticeBuild | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = practice.filter((item) => active === "all" || item.type === active);
  const filters = [{ id: "all" as const, label: ui.all[lang] }, ...types.map((id) => ({ id, label: practiceTypes[id][lang] }))];
  const count = (id: PracticeType | "all") => practice.filter((item) => id === "all" || item.type === id).length;
  // Open the dialog after its content has rendered, so focus lands on the close button.
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);
  const close = () => dialog.current?.close();
  const links = (item: PracticeBuild) => (
    <p className="card-links">
      <a href={item.live} target="_blank" rel="noreferrer" aria-label={`${ui.live[lang]}: ${item.title[lang]}`}><Icon name="external" />{ui.live[lang]}</a>
      <a href={item.code} target="_blank" rel="noreferrer" aria-label={`${ui.code[lang]}: ${item.title[lang]}`}><Icon name="github" />{ui.code[lang]}</a>
    </p>
  );

  return (
    <>
      <div className="filters" role="group" aria-label={ui.filterLabel[lang]}>
        {filters.map(({ id, label }) => (
          <button key={id} type="button" aria-pressed={active === id} onClick={() => startTransition(() => setActive(id))}>
            {label}<span className="count">{count(id)}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">{shown.length} {ui.countLabel[lang]}</p>
      <ul className="practice">
        {shown.map((item) => (
          <ViewTransition key={item.live}>
            <li className="card" data-type={item.type}>
              <button type="button" className="card-shot" onClick={() => setOpen(item)} aria-label={`${ui.viewProject[lang]}: ${item.title[lang]}`}>
                <Image src={item.image} alt="" width={960} height={600} sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 30vw" />
                <span className="card-zoom"><Icon name="expand" /></span>
              </button>
              <div className="card-body">
                <h3>{item.title[lang]}</h3>
                <p className="card-about">{item.about[lang]}</p>
                <ul className="chips" dir="ltr">{item.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                {item.credit && <p className="credit">{ui.after[lang]} <bdi>{item.credit}</bdi></p>}
                {links(item)}
              </div>
            </li>
          </ViewTransition>
        ))}
      </ul>
      <dialog ref={dialog} className="lightbox project-box" aria-label={open?.title[lang]} onClick={(event) => { if (event.target === event.currentTarget) close(); }} onClose={() => setOpen(null)}>
        {open && (
          <>
            <button type="button" className="tool box-close" onClick={close} aria-label={ui.close[lang]}><Icon name="close" /></button>
            <Image src={open.image} alt={open.title[lang]} width={960} height={600} sizes="(max-width: 1000px) 94vw, 920px" />
            <div className="box-text">
              <h3>{open.title[lang]}</h3>
              <p>{open.about[lang]}</p>
              <ul className="chips" dir="ltr">{open.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
              {open.credit && <p className="credit">{ui.after[lang]} <bdi>{open.credit}</bdi></p>}
              {links(open)}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
