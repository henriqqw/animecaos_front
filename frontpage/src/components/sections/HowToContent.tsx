import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { BrandIcon } from "@/components/ui/BrandIcons";
import DialogText from "@/components/ui/DialogText";
import GameMenu from "@/components/ui/GameMenu";
import Mascot from "@/components/ui/Mascot";
import { localizePath } from "@/lib/locale-paths";
import { PAGES } from "@/lib/pages";
import "./pages.css";

/** The app screen for steps 2 to 4: the desktop one, and the phone one for small screens. */
const SHOTS = [
    { desktop: "search_results", height: 856, phone: "search" },
    { desktop: "anime_page", height: 864, phone: "anime" },
    { desktop: "downloads", height: 860, phone: "downloads" },
] as const;

const PLATFORMS = [["windows", "Windows"], ["linux", "Linux"], ["android", "Android"]] as const;

function StepArt({ index }: { index: number }) {
    const locale = useLocale();
    if (index === 0) {
        return (
            <div className="steps-art steps-platforms">
                {PLATFORMS.map(([icon, label]) => (
                    <Link key={icon} href={`${localizePath(locale, PAGES.download)}#${icon}`} data-umami-event="howto_platform" data-umami-event-platform={icon}>
                        <BrandIcon name={icon} size={64} />{label}
                    </Link>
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
                        <GameMenu
                            label={t("steps_label")}
                            items={steps.map((step, i) => ({
                                key: step.title,
                                href: `#step-${i + 1}`,
                                label: <><b>{i + 1}</b>{step.title}</>,
                            }))}
                        />
                        <div className="ask-box">
                            <div className="ask-answer">
                                <strong className="ask-tag">AnimeCaos</strong>
                                <DialogText text={t("greeting")} />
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
                </div>
            </div>
        </>
    );
}
