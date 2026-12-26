import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { DiscordGlyph, XGlyph } from "@/components/ui/BrandIcons";
import { localizePath } from "@/lib/locale-paths";
import { NAV_KEY, PAGE_IDS, PAGES } from "@/lib/pages";

const LINKS = [
    { icon: Github, label: "GitHub", href: "https://github.com/henriqqw/animecaos" },
    { icon: XGlyph, label: "Twitter / X", href: "https://x.com/getanimecaos" },
    { icon: DiscordGlyph, label: "Discord", href: "https://discord.com/users/chaosphory" },
    { icon: Instagram, label: "Instagram", href: "https://www.instagram.com/getanimecaos/" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/henrique-lanzoni-ab0828371/" },
    { icon: Mail, label: "Email", href: "mailto:lanzonicmpny13@gmail.com" },
];

export default function Footer({ locale }: { locale: string }) {
    const t = useTranslations("footer");
    const navT = useTranslations("nav");

    const navLinks = [
        { href: localizePath(locale, "/"), label: navT("home"), event: "nav_home" },
        ...PAGE_IDS.map((id) => ({ href: localizePath(locale, PAGES[id]), label: navT(NAV_KEY[id]), event: `nav_${id}` })),
    ];

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/wordmark-sm.webp" alt="AnimeCaos" className="footer-wordmark" width={240} height={126} loading="lazy" />
                        <p>{t("rights")}</p>
                    </div>

                    <nav aria-labelledby="footer-pages">
                        <h2 id="footer-pages">{t("pages")}</h2>
                        <ul className="footer-pages">
                            {navLinks.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="footer-nav-link" data-umami-event={l.event} data-umami-event-source="footer">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h2 id="footer-social">{t("social")}</h2>
                        <ul className="footer-social" aria-labelledby="footer-social">
                            {LINKS.map(({ icon: Icon, label, href }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        target={href.startsWith("mailto") ? undefined : "_blank"}
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="footer-social-link"
                                    >
                                        <Icon size={18} aria-hidden="true" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="footer-end">
                    <p>
                        {t("made")}{" "}
                        <a href="https://caosdev.vercel.app" target="_blank" rel="noopener noreferrer">@henriqqw</a>
                    </p>
                    <p>{t("disclaimer")}</p>
                </div>
            </div>
        </footer>
    );
}
