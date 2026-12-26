"use client";

import { Download, Github, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localizeCurrentPath, localizePath } from "@/lib/locale-paths";
import { NAV_KEY, PAGE_IDS, PAGES } from "@/lib/pages";
import { useRelease } from "@/lib/release/context";

const GITHUB = "https://github.com/henriqqw/animecaos";

function Logo() {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/wordmark-sm.webp" alt="AnimeCaos" className="brand-wordmark" width={240} height={126} />;
}

export default function Navbar({ locale }: { locale: string }) {
    const t = useTranslations("nav");
    const release = useRelease();
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const menuRef = useRef<HTMLDialogElement>(null);

    const homePath = localizePath(locale, "/");
    const downloadPath = localizePath(locale, PAGES.download);
    const otherLocale = locale === "pt" ? "en" : "pt";
    const otherPath = localizeCurrentPath(pathname, otherLocale);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const closeMenu = () => menuRef.current?.close();

    const links = [
        { href: homePath, label: t("home") },
        ...PAGE_IDS.map((id) => ({ href: localizePath(locale, PAGES[id]), label: t(NAV_KEY[id]) })),
    ].map((link) => (
        <Link
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            className="nav-link"
            aria-current={pathname === link.href ? "page" : undefined}
        >
            {link.label}
        </Link>
    ));


    return (
        <>
            <header className={`navbar${scrolled ? " is-scrolled" : ""}`}>
                <div className="container">
                    <Link href={homePath} className="nav-brand"><Logo /></Link>

                    <nav className="nav-links hide-mobile" aria-label={t("main")}>{links}</nav>

                    <div className="nav-actions">
                        <Link href={otherPath} hrefLang={otherLocale} className="nav-locale hide-mobile">
                            {otherLocale.toUpperCase()}
                            <span className="sr-only" lang={otherLocale}> {t("other")}</span>
                        </Link>
                        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btn-ghost nav-github nav-solid hide-mobile">
                            <Github size={15} aria-hidden="true" />
                            GitHub
                        </a>
                        <Link href={downloadPath} id="nav-download-btn" data-umami-event="navbar_download_page" className="btn btn-primary nav-download">
                            <Download size={15} aria-hidden="true" />
                            {t("download")}
                        </Link>
                        <button
                            type="button"
                            className="nav-square hide-desktop"
                            onClick={() => menuRef.current?.showModal()}
                            aria-label={t("openMenu")}
                            aria-haspopup="dialog"
                        >
                            <Menu size={22} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </header>

            {/* A native modal dialog: it traps the focus, closes on Escape and gives the focus back by itself. */}
            <dialog
                ref={menuRef}
                className="nav-menu"
                aria-label={t("menu")}
                onClick={(e) => { if (e.target === e.currentTarget) closeMenu(); }}
            >
                <div>
                    <div className="nav-menu-top">
                        <Logo />
                        <button type="button" className="nav-square" onClick={closeMenu} aria-label={t("closeMenu")}>
                            <X size={22} aria-hidden="true" />
                        </button>
                    </div>
                    <nav aria-label={t("main")}>{links}</nav>
                    <div className="nav-menu-end">
                        <Link href={otherPath} hrefLang={otherLocale} lang={otherLocale} onClick={closeMenu} className="nav-locale">{t("other")}</Link>
                        <Link href={downloadPath} id="nav-mobile-download-btn" data-umami-event="navbar_mobile_download_page" className="btn btn-primary" onClick={closeMenu}>
                            <Download size={18} aria-hidden="true" />
                            {t("download")} {release.tag}
                        </Link>
                    </div>
                </div>
            </dialog>
        </>
    );
}
