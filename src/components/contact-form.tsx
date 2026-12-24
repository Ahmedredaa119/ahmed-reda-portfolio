"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import type { Lang } from "@/content/types";
import { ui } from "@/content/ui";

export function ContactForm({ lang }: { lang: Lang }) {
  const writeEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `${data.get("topic")} - ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="form" onSubmit={writeEmail}>
      <label>{ui.form.name[lang]}<input name="name" required autoComplete="name" /></label>
      <label>{ui.form.topic[lang]}
        <select name="topic">{ui.form.topics.map((topic) => <option key={topic.en}>{topic[lang]}</option>)}</select>
      </label>
      <label>{ui.form.message[lang]}<textarea name="message" required rows={5} /></label>
      <button className="button" type="submit">{ui.form.submit[lang]}</button>
      <p className="note">{ui.form.note[lang]}</p>
    </form>
  );
}

export function CopyEmail({ lang }: { lang: Lang }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };
  const label = { idle: ui.copyEmail, copied: ui.copied, failed: ui.copyFailed }[state][lang];
  return <button type="button" className="button quiet" onClick={copy}><span aria-live="polite">{label}</span></button>;
}
