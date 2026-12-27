"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState, type ReactNode } from "react";
import { BrandRow, type BrandName } from "@/components/ui/BrandIcons";
import DialogText from "@/components/ui/DialogText";
import GameMenu from "@/components/ui/GameMenu";
import Mascot, { type MascotName } from "@/components/ui/Mascot";
import { localizePath } from "@/lib/locale-paths";
import { PAGES } from "@/lib/pages";
import { useEntrance } from "@/lib/use-entrance";

const QUESTIONS = [
    { id: "find", mascot: "wondering" },
    { id: "ads", mascot: "wink" },
    { id: "offline", mascot: "reading" },
    { id: "devices", mascot: "phone" },
    { id: "list", mascot: "heart" },
    { id: "next", mascot: "waiting" },
] as const satisfies readonly { id: string; mascot: MascotName }[];

/** Answers that name other products show their logos. */
const BRANDS: Partial<Record<(typeof QUESTIONS)[number]["id"], readonly BrandName[]>> = {
    devices: ["windows", "linux", "android"],
    list: ["anilist", "myanimelist"],
};

export default function AskMascot() {
    const t = useTranslations("ask");
    const locale = useLocale();
    const [active, setActive] = useState<(typeof QUESTIONS)[number]["id"]>("find");
    const boxRef = useRef<HTMLDivElement>(null);
    const { ref: sceneRef, waiting } = useEntrance<HTMLDivElement>();

    const answer = (id: typeof active, line: ReactNode) => (
        <>
            {line}
            {BRANDS[id] && (
                <div className="ask-extra">
                    <BrandRow names={BRANDS[id]} />
                    {id === "devices" && (
                        <Link href={localizePath(locale, PAGES.download)} data-umami-event="home_ask_downloads">
                            {t("download")}
                        </Link>
                    )}
                </div>
            )}
        </>
    );

    return (
        <section className="section ask" id="ask">
            <div className="container">
                <h2 className="heading-lg ask-title">{t("title")}</h2>

                <div className={waiting ? "ask-scene is-waiting" : "ask-scene"} ref={sceneRef}>
                    <div className="ask-stage">
                        {QUESTIONS.map(({ id, mascot }) => (
                            <Mascot key={id} name={mascot} size={390} className={active === id ? "is-active" : ""} />
                        ))}
                    </div>

                    <GameMenu
                        items={QUESTIONS.map(({ id }) => ({
                            key: id,
                            label: t(`items.${id}.q`),
                            attributes: { "aria-controls": "ask-answer", "data-umami-event": "home_ask", "data-umami-event-question": id },
                        }))}
                        current={QUESTIONS.findIndex(({ id }) => id === active)}
                        onPick={(i) => {
                            setActive(QUESTIONS[i].id);
                            boxRef.current?.scrollIntoView({ block: "nearest" });
                        }}
                    />

                    <div className="ask-box" ref={boxRef}>
                        <div className="ask-answer" id="ask-answer" aria-live="polite">
                            <h3>{t(`items.${active}.tag`)}</h3>
                            {answer(active, <DialogText key={active} text={t(`items.${active}.a`)} waiting={waiting} />)}
                        </div>
                        {/* Invisible copies keep the box as tall as its longest answer, so the options never jump. */}
                        {QUESTIONS.map(({ id }) => (
                            <div key={id} className="ask-answer ask-answer--sizer" aria-hidden="true">{answer(id, <p>{t(`items.${id}.a`)}..</p>)}</div>
                        ))}
                    </div>
                </div>

                <div className="ask-more">
                    <p>{t("more")}</p>
                    <Link href={localizePath(locale, PAGES.contact)} className="btn btn-ghost" data-umami-event="home_contact">
                        <MessageCircle size={20} aria-hidden="true" />
                        {t("contact")}
                    </Link>
                </div>
            </div>
        </section>
    );
}
