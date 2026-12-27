import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import StepIcon from "@/components/ui/StepIcon";
import { localizePath } from "@/lib/locale-paths";
import { PAGES } from "@/lib/pages";

/** The four steps at a glance. Each one opens its own explanation on the How to use page. */
export default function HomeStart() {
    const t = useTranslations("start");
    const howto = useTranslations("howto");
    const href = localizePath(useLocale(), PAGES.howto);
    const steps = howto.raw("steps") as { title: string }[];
    const lines = t.raw("lines") as string[];

    return (
        <section className="start" aria-labelledby="start-title">
            <div className="container">
                <h2 id="start-title">{t("title")}</h2>
                <ol>
                    {steps.map(({ title }, i) => (
                        <li key={title}>
                            <Link href={`${href}#step-${i + 1}`} data-umami-event="home_step" data-umami-event-step={i + 1}>
                                <span aria-hidden="true">{i + 1}</span>
                                <StepIcon step={i} />
                                <strong>{title}</strong>
                                <small>{lines[i]}</small>
                            </Link>
                        </li>
                    ))}
                </ol>
                <Link href={href} className="btn btn-primary" data-umami-event="home_howto">
                    {t("cta")}
                    <ArrowRight size={20} aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
