"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState, type CSSProperties, type ReactNode } from "react";
import { BrandIcon, type BrandName } from "@/components/ui/BrandIcons";
import PixelWindow from "@/components/ui/PixelWindow";
import { useEntrance } from "@/lib/use-entrance";

const WINDOWS = ["hub", "player", "download", "install", "accounts", "next"] as const;
type WindowId = (typeof WINDOWS)[number];

function CheckList({ items, icons }: { items: string[]; icons: readonly BrandName[] }) {
    return (
        <ul className="desk-panel">
            {items.map((item, i) => (
                <li key={item}>
                    <BrandIcon name={icons[i]} />
                    {item}
                    <span className="desk-check" aria-hidden="true" />
                </li>
            ))}
        </ul>
    );
}

/** One window, sliding in when it is reached and coming to the front when touched. */
function DeskWindow({ id, order, active, onPick, children }: {
    id: WindowId;
    order: number;
    active: boolean;
    onPick: (id: WindowId) => void;
    children: ReactNode;
}) {
    const { ref, waiting } = useEntrance<HTMLElement>();
    return (
        <article
            ref={ref}
            className={`desk-window desk-window--${id}${waiting ? " is-waiting" : ""}`}
            style={{ "--i": order % 3 } as CSSProperties}
            data-active={active}
            onPointerDown={() => onPick(id)}
        >
            {children}
        </article>
    );
}

export default function Features() {
    const t = useTranslations("features");
    const [active, setActive] = useState<WindowId | null>(null);

    // What each window shows above (or, for the dialog, below) its description.
    const demos: Record<WindowId, ReactNode> = {
        hub: (
            <div className="desk-shot desk-shot--search">
                <Image src="/screenshots/mobile/search.webp" alt="" width={1080} height={2400} sizes="(max-width: 640px) 90vw, 460px" />
            </div>
        ),
        player: (
            <div className="desk-shot">
                <Image src="/screenshots/mobile/player.webp" alt="" width={1800} height={810} sizes="(max-width: 1023px) 95vw, 700px" />
            </div>
        ),
        download: (
            <div className="desk-panel" aria-hidden="true">
                <span>{t("demo.downloading")}</span>
                <div className="desk-progress"><i /></div>
            </div>
        ),
        install: <CheckList items={t.raw("demo.installs") as string[]} icons={["windows", "linux", "android"]} />,
        accounts: <CheckList items={t.raw("demo.accounts") as string[]} icons={["anilist", "myanimelist"]} />,
        next: (
            <div className="desk-choices" aria-hidden="true">
                <span>{t("demo.watch_now")}</span>
                <span>{t("demo.cancel")}</span>
            </div>
        ),
    };

    return (
        <section className="section desk" id="features">
            <div className="container">
                <h2 className="heading-lg desk-title">{t("title")}</h2>
                <p className="desk-sub">{t("sub")}</p>

                <div className="desk-area">
                    {WINDOWS.map((id, i) => {
                        const text = <p className="desk-text">{t(`windows.${id}.desc`)}</p>;
                        return (
                            <DeskWindow key={id} id={id} order={i} active={active === id} onPick={setActive}>
                                <PixelWindow title={t(`windows.${id}.title`)} titleAs="h3">
                                    {id === "next" ? <>{text}{demos[id]}</> : <>{demos[id]}{text}</>}
                                </PixelWindow>
                            </DeskWindow>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
