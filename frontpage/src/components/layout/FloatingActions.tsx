"use client";

import { ArrowUp, Download } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import "./floating-actions.css";

/** How far down the page counts as "scrolled", as on the portfolio. */
const SCROLLED_PX = 420;

/** Two square shortcuts in the corner of every page: to the end or back to the top, and to the downloads. */
export default function FloatingActions({ downloadHref }: { downloadHref: string }) {
    const t = useTranslations("float");
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            setScrolled(window.scrollY > SCROLLED_PX);
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    const label = t(scrolled ? "up" : "down");
    return (
        <nav className="floating-actions" aria-label={t("aria")}>
            <button
                type="button"
                className={scrolled ? "floating-action" : "floating-action is-down"}
                aria-label={label}
                title={label}
                onClick={() => window.scrollTo({ top: scrolled ? 0 : document.documentElement.scrollHeight })}
            >
                <ArrowUp size={20} aria-hidden="true" />
            </button>
            <Link href={downloadHref} className="floating-action floating-action--download" aria-label={t("download")} title={t("download")} data-umami-event="floating_download">
                <Download size={20} aria-hidden="true" />
            </Link>
        </nav>
    );
}
