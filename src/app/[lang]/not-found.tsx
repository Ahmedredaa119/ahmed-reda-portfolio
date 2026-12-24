"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ui } from "@/content/ui";

export default function NotFound() {
  const lang = useParams().lang === "ar" ? "ar" : "en";
  return (
    <section className="wrap not-found">
      <h1>{ui.notFound.title[lang]}</h1>
      <p>{ui.notFound.body[lang]}</p>
      <Link className="button" href={`/${lang}`}>{ui.notFound.home[lang]}</Link>
    </section>
  );
}
