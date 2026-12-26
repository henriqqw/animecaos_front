import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import GameCase from "@/components/ui/GameCase";
import { localizePath } from "@/lib/locale-paths";
import { PAGES } from "@/lib/pages";

/** The way from the home page into About, with the same boxed game that opens it. */
export default function HomeInside() {
    const t = useTranslations("inside");
    const locale = useLocale();

    return (
        <section className="inside" aria-labelledby="inside-title">
            <div className="container">
                <GameCase />
                <div>
                    <h2 id="inside-title" className="heading-poster">{t("title")}</h2>
                    <p>{t("text")}</p>
                    <Link href={localizePath(locale, PAGES.about)} className="btn btn-primary" data-umami-event="home_about">
                        {t("cta")}
                        <ArrowRight size={20} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
