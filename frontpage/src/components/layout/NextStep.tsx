import { ArrowUpRight, Download, Play } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { localizePath } from "@/lib/locale-paths";
import { PAGE_IDS, PAGES, type PageId } from "@/lib/pages";
import "./next-step.css";

/** Where each page sends the visitor. After a download, the lesson picks up from the step that follows it. */
const NEXT: Record<PageId, { page: PageId; hash?: string }> = {
    about: { page: "howto" },
    howto: { page: "download" },
    download: { page: "howto", hash: "#step-2" },
    contact: { page: "download" },
};

/** Closes every inner page: one clear next step, plus the remaining pages. No page is a dead end. */
export default function NextStep({ from }: { from: PageId }) {
    const t = useTranslations("next");
    const locale = useLocale();
    const { page: next, hash = "" } = NEXT[from];
    const Icon = next === "download" ? Download : Play;

    return (
        <section className={`next next--${from}`} aria-labelledby="next-title">
            <div className="container">
                <div className="next-main">
                    <h2 id="next-title">{t(`${from}.title`)}</h2>
                    <p>{t(`${from}.text`)}</p>
                    <Link
                        className="btn btn-primary"
                        href={localizePath(locale, PAGES[next]) + hash}
                        data-umami-event="next_step"
                        data-umami-event-from={from}
                        data-umami-event-to={next}
                    >
                        <Icon size={20} aria-hidden="true" />
                        {t(`${from}.cta`)}
                    </Link>
                </div>
                <nav aria-label={t("label")}>
                    <ul>
                        {PAGE_IDS.filter((id) => id !== from && id !== next).map((id) => (
                            <li key={id}>
                                <Link
                                    href={localizePath(locale, PAGES[id])}
                                    data-umami-event="next_step"
                                    data-umami-event-from={from}
                                    data-umami-event-to={id}
                                >
                                    <strong>{t(`links.${id}.title`)}</strong>
                                    <span>{t(`links.${id}.text`)}</span>
                                    <ArrowUpRight size={30} strokeWidth={3} aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </section>
    );
}
