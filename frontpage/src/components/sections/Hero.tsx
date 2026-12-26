"use client";

import Link from "next/link";
import { Download, Github } from "lucide-react";
import { useTranslations } from "next-intl";
import Mascot from "@/components/ui/Mascot";
import { useRelease } from "@/lib/release/context";
import { localizePath } from "@/lib/locale-paths";

const GITHUB_URL = "https://github.com/henriqqw/animecaos";

export default function Hero({ locale }: { locale: string }) {
    const t = useTranslations("hero");
    const release = useRelease();
    const downloadPath = localizePath(locale, "/download");

    return (
        <section id="hero" className="hero">
            <div className="container hero-inner">
                <div className="hero-copy">
                    <h1 className="hero-title">
                        {t("headline1")} <span>{t("headline2")}</span>
                    </h1>
                    <p className="hero-sub">{t("sub")}</p>
                    <div className="hero-actions">
                        <Link href={downloadPath} id="hero-download-btn" data-umami-event="hero_download_cta" className="btn btn-primary">
                            <Download size={20} aria-hidden="true" />
                            {t("cta_download")}
                        </Link>
                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" id="hero-github-btn" className="btn btn-ghost">
                            <Github size={20} aria-hidden="true" />
                            {t("cta_github")}
                        </a>
                    </div>
                    <Link href={downloadPath} className="hero-platforms">
                        {t("platforms", { version: release.tag })}
                    </Link>
                </div>
                <Mascot name="wink" size={860} sizes="(max-width: 768px) 380px, min(60vw, 860px)" eager className="hero-mascot" />
            </div>
        </section>
    );
}
