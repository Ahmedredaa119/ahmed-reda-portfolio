import type { Metadata, Viewport } from "next";
import { Alexandria } from "next/font/google";
import { notFound } from "next/navigation";
import { Backdrop } from "@/components/backdrop";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PathMemory } from "@/components/back-button";
import { Reveal } from "@/components/reveal";
import { profile } from "@/content/profile";
import { languages } from "@/content/types";
import { ui } from "@/content/ui";
import { alternates, isLang, siteUrl } from "@/lib/site";
import "../globals.css";

const alexandria = Alexandria({ subsets: ["latin", "arabic"], variable: "--font-alexandria", display: "swap" });

export const generateStaticParams = () => languages.map((lang) => ({ lang }));

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f2f6fb" }, { media: "(prefers-color-scheme: dark)", color: "#0b1a36" }],
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const title = `${profile.name[lang]} | ${profile.role[lang]}`;
  const description = `${profile.headline[lang]} ${profile.availability[lang]}`;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s | ${profile.name[lang]}` },
    description,
    alternates: { canonical: `/${lang}`, ...alternates() },
    openGraph: { title, description, type: "website", locale: lang === "ar" ? "ar_EG" : "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", images: ["/og.png"] },
  };
}

/** Runs before first paint so a saved light theme never flashes dark. */
const themeScript = `document.documentElement.classList.add("js");try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} data-theme="dark" className={alexandria.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Backdrop />
        <a className="skip" href="#main">{ui.skip[lang]}</a>
        <Header lang={lang} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer lang={lang} />
        <Reveal />
        <PathMemory />
      </body>
    </html>
  );
}
