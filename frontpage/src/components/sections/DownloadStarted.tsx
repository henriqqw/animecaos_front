"use client";

import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useEffect, useState } from "react";
import { localizePath } from "@/lib/locale-paths";
import { PAGES } from "@/lib/pages";

type Platform = "windows" | "android" | "linux";

/** After a click on any download button: confirms it and points to what comes next on that platform. */
export default function DownloadStarted() {
    const t = useTranslations("download");
    const locale = useLocale();
    const [platform, setPlatform] = useState<Platform | null>(null);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const link = (e.target as Element).closest<HTMLElement>("[data-download]");
            if (link) setPlatform(link.dataset.download as Platform);
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

    return (
        <div role="status" className="started-region">
            {platform && (
                <div className="started">
                    <p>
                        <strong>{t("started")}</strong>{" "}
                        {platform === "windows" ? (
                            <Link href={`${localizePath(locale, PAGES.howto)}#step-2`} data-umami-event="download_started_next">{t("started_windows")}</Link>
                        ) : (
                            <a href={`#guide-${platform}`} data-umami-event="download_started_next" onClick={() => setPlatform(null)}>{t(`${platform}_how`)}</a>
                        )}
                    </p>
                    <button type="button" onClick={() => setPlatform(null)} aria-label={t("dismiss")}>
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>
            )}
        </div>
    );
}
