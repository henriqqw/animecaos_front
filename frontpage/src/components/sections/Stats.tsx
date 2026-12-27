"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePrefersReducedMotion } from "@/lib/device";
import { localizePath } from "@/lib/locale-paths";
import { PAGES } from "@/lib/pages";
import { useTotalDownloads } from "@/lib/release/context";
import { useInView } from "@/lib/use-in-view";
import BillStub from "./BillStub";

type CountParts = {
    prefix: string;
    end: number;
    suffix: string;
};

const parseCountValue = (raw: string): CountParts | null => {
    const match = raw.trim().match(/^([^0-9]*)(\d+)([^0-9]*)$/);
    if (!match) return null;
    return {
        prefix: match[1] ?? "",
        end: Number(match[2]),
        suffix: match[3] ?? "",
    };
};

function CountUp({ end, prefix = "", suffix = "" }: { end: number | null; prefix?: string; suffix?: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        if (!inView || end === null || reducedMotion) return;
        if (end <= 0) return;

        const duration = 2100;
        let frame = 0;
        const startAt = performance.now();

        const animate = (now: number) => {
            const progress = Math.min((now - startAt) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(end * eased));
            if (progress < 1) {
                frame = requestAnimationFrame(animate);
            }
        };

        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, [inView, end, reducedMotion]);

    if (end === null) {
        return <span ref={ref} style={{ opacity: 0.3 }}>—</span>;
    }

    return <span ref={ref}>{prefix}{reducedMotion ? end : count}{suffix}</span>;
}

export default function Stats() {
    const t = useTranslations("stats");
    const hero = useTranslations("hero");
    const locale = useLocale();
    const downloads = useTotalDownloads();

    const items: Array<{ label: string; value: string }> = [
        { label: t("sources"), value: t("sources_val") },
        { label: t("zero_ads"), value: t("zero_ads_val") },
        { label: t("platforms"), value: t("platforms_val") },
        { label: t("open_source"), value: t("open_source_val") },
    ];

    return (
        <section className="bill">
            <div className="container bill-inner">
                <div className="bill-copy">
                    <h2 className="heading-poster">{t("title")}</h2>
                    <p>{t("sub")}</p>
                    <div className="hero-actions">
                        <Link href={localizePath(locale, PAGES.download)} className="btn btn-primary" data-umami-event="home_bill_download">
                            <Download size={20} aria-hidden="true" />
                            {hero("cta_download")}
                        </Link>
                    </div>
                </div>
                <div className="bill-paper">
                    <BillStub>
                        <p className="bill-shop">AnimeCaos</p>
                        <p className="bill-note">{t("receipt_note")}</p>
                        <p className="bill-cut" aria-hidden="true">{t("receipt_cut")}</p>
                    </BillStub>
                    <div className="bill-body">
                        <dl>
                            {items.map(({ label, value }) => {
                                const parsed = parseCountValue(value);
                                return (
                                    <div key={label}>
                                        <dt>{label}</dt>
                                        <dd>{parsed ? <CountUp {...parsed} /> : value}</dd>
                                    </div>
                                );
                            })}
                            <div>
                                <dt>{t("downloads")}</dt>
                                <dd><CountUp end={downloads} suffix="+" /></dd>
                            </div>
                            <div className="bill-total">
                                <dt>{t("total")}</dt>
                                <dd>{t("total_val")}</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}
