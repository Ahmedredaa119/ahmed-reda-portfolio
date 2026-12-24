import { profile } from "@/content/profile";
import type { Lang } from "@/content/types";
import { ui } from "@/content/ui";
import { ContactForm, CopyEmail } from "./contact-form";
import { Icon, type IconName } from "./icons";

export function Footer({ lang }: { lang: Lang }) {
  const channels: { id: string; icon: IconName; label: string; value: string; href: string; external?: boolean }[] = [
    { id: "email", icon: "mail", label: ui.email[lang], value: profile.email, href: `mailto:${profile.email}` },
    { id: "whatsapp", icon: "whatsapp", label: ui.whatsapp[lang], value: profile.phoneDisplay, href: `https://wa.me/${profile.phone.slice(1)}`, external: true },
    { id: "linkedin", icon: "linkedin", label: "LinkedIn", value: "ahmed-reda187", href: profile.linkedin, external: true },
    { id: "github", icon: "github", label: "GitHub", value: profile.githubUser, href: profile.github, external: true },
  ];
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="section-head center" data-reveal>
          <h2>{ui.contactTitle[lang]}</h2>
          <p>{profile.availability[lang]} {ui.contactIntro[lang]}</p>
        </div>
        <div className="contact">
          <div className="contact-side" data-reveal>
            <ul className="channels">
              {channels.map((channel) => (
                <li key={channel.id}>
                  <a className="channel" data-channel={channel.id} href={channel.href} {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}>
                    <Icon name={channel.icon} className="channel-icon" />
                    <span><span className="channel-label">{channel.label}</span><bdi dir="ltr" className="channel-value">{channel.value}</bdi></span>
                    <Icon name="arrow" className="channel-go" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="contact-extra">
              <span className="where"><Icon name="pin" />{profile.location[lang]}</span>
              <CopyEmail lang={lang} />
            </p>
          </div>
          <div className="form-card" data-reveal>
            <h3>{ui.sendMessage[lang]}</h3>
            <ContactForm lang={lang} />
          </div>
        </div>
        <p className="credits">© {new Date().getFullYear()} {profile.name[lang]}</p>
      </div>
    </footer>
  );
}
