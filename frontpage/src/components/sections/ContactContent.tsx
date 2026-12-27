import { ArrowUpRight, Github, Instagram, Linkedin, Mail, Play } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { preload } from "react-dom";
import { DiscordGlyph, XGlyph } from "@/components/ui/BrandIcons";
import Mascot from "@/components/ui/Mascot";
import { localizePath } from "@/lib/locale-paths";
import { PAGES } from "@/lib/pages";
import "./pages.css";

const ISSUES = "github.com/henriqqw/animecaos/issues";

const SOCIALS = [
    { icon: Github, label: "GitHub", handle: "@henriqqw", href: "https://github.com/henriqqw", descKey: "github" },
    { icon: XGlyph, label: "Twitter / X", handle: "@getanimecaos", href: "https://x.com/getanimecaos", descKey: "x" },
    { icon: DiscordGlyph, label: "Discord", handle: "chaosphory", href: "https://discord.com/users/chaosphory", descKey: "discord" },
    { icon: Instagram, label: "Instagram", handle: "@getanimecaos", href: "https://www.instagram.com/getanimecaos/", descKey: "instagram" },
    { icon: Linkedin, label: "LinkedIn", handle: "henrique-lanzoni", href: "https://www.linkedin.com/in/henrique-lanzoni-ab0828371/", descKey: "linkedin" },
    { icon: Mail, label: "Email", handle: "lanzonicmpny13@gmail.com", href: "mailto:lanzonicmpny13@gmail.com", descKey: "email" },
] as const;

export default function ContactContent() {
    // The hero's background comes from the CSS, where the browser would only find it late.
    preload("/contact-board.svg", { as: "image", fetchPriority: "high" });
    const t = useTranslations("contact");
    const locale = useLocale();

    return (
        <>
            <section className="hero poster poster--contact" aria-labelledby="contact-title">
                <div className="container hero-inner">
                    <div className="hero-copy">
                        <h1 id="contact-title" className="hero-title">{t("title")}</h1>
                        <p className="hero-sub">{t("sub")}</p>
                        <div className="hero-actions">
                            <a href={`https://${ISSUES}`} target="_blank" rel="noopener noreferrer" id="github-issue-btn" className="btn btn-primary">
                                <Github size={20} aria-hidden="true" />
                                {t("issue")}
                            </a>
                            <Link href={localizePath(locale, PAGES.howto)} className="btn btn-ghost" data-umami-event="contact_howto">
                                <Play size={20} aria-hidden="true" />
                                {t("help")}
                            </Link>
                        </div>
                        <p className="poster-note">{ISSUES}</p>
                    </div>
                    <Mascot name="bug" size={700} sizes="(max-width: 768px) 360px, min(54vw, 700px)" eager className="hero-mascot" />
                </div>
            </section>

            <section className="ledger" aria-labelledby="contact-links">
                <div className="container">
                    <h2 id="contact-links">{t("links_title")}</h2>
                    <ul>
                        {SOCIALS.map(({ icon: Icon, label, handle, href, descKey }) => (
                            <li key={label}>
                                <a
                                    className="ledger-row ledger-link"
                                    href={href}
                                    target={href.startsWith("mailto") ? undefined : "_blank"}
                                    rel="noopener noreferrer"
                                >
                                    <span className="ledger-icon"><Icon size={30} aria-hidden="true" /></span>
                                    <strong>{label}</strong>
                                    <span className="ledger-handle">{handle}</span>
                                    <small>{t(`socials.${descKey}`)}</small>
                                    <ArrowUpRight className="ledger-arrow" size={30} strokeWidth={3} aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </>
    );
}
