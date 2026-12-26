import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { BrandIcon } from "@/components/ui/BrandIcons";
import Mascot from "@/components/ui/Mascot";
import { localizePath } from "@/lib/locale-paths";
import "./pages.css";

/** The app screen for steps 2 to 4: the desktop one, and the phone one for small screens. */
const SHOTS = [
    { desktop: "search_results", height: 856, phone: "search" },
    { desktop: "anime_page", height: 864, phone: "anime" },
    { desktop: "downloads", height: 860, phone: "downloads" },
] as const;

const PLATFORMS = [["windows", "Windows"], ["linux", "Linux"], ["android", "Android"]] as const;

function StepArt({ index }: { index: number }) {
    if (index === 0) {
        return (
            <div className="steps-art steps-platforms" aria-hidden="true">
                {PLATFORMS.map(([icon, label]) => (
                    <span key={icon}><BrandIcon name={icon} size={64} />{label}</span>
                ))}
            </div>
        );
    }
    const shot = SHOTS[index - 1];
    return (
        <div className="steps-art">
            <Image className="steps-desktop" src={`/screenshots/${shot.desktop}.png`} alt="" width={1599} height={shot.height} sizes="620px" />
            <Image className="steps-phone" src={`/screenshots/mobile/${shot.phone}.webp`} alt="" width={1080} height={2400} sizes="(max-width: 640px) 100vw, 1px" />
        </div>
    );
}

export default function HowToContent() {
    const t = useTranslations("howto");
    const locale = useLocale();
    const steps = t.raw("steps") as { title: string; desc: string }[];

    return (
        <>
            <section className="section ask steps-intro" aria-labelledby="howto-title">
                <div className="container">
                    <h1 id="howto-title" className="heading-poster">{t("title")}</h1>
                    <p className="steps-sub">{t("sub")}</p>

                    <div className="ask-scene">
                        <div className="ask-stage">
                            <Mascot name="wondering" size={390} eager className="is-active" />
                        </div>
                        <nav className="ask-options" aria-label={t("steps_label")}>
                            {steps.map((step, i) => (
                                <a key={step.title} href={`#step-${i + 1}`}><span>{i + 1}</span>{step.title}</a>
                            ))}
                        </nav>
                        <div className="ask-box">
                            <div className="ask-answer">
                                <strong className="ask-tag">AnimeCaos</strong>
                                <p>{t("greeting")}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="steps">
                <div className="container">
                    <ol>
                        {steps.map((step, i) => (
                            <li key={step.title} id={`step-${i + 1}`}>
                                <div className="steps-copy">
                                    <h2><span aria-hidden="true">{i + 1}</span>{step.title}</h2>
                                    <p>{step.desc}</p>
                                </div>
                                <StepArt index={i} />
                            </li>
                        ))}
                    </ol>
                    <div className="hero-actions">
                        <Link
                            href={localizePath(locale, "/download")}
                            id="howto-download-btn"
                            data-analytics-channel="howto_cta"
                            data-umami-event="howto_cta_downloads"
                            className="btn btn-primary"
                        >
                            <Download size={20} aria-hidden="true" />
                            {t("cta")}
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
