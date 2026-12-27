"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { BrandRow } from "@/components/ui/BrandIcons";
import Mascot from "@/components/ui/Mascot";
import { useRelease } from "@/lib/release/context";
import { useEntrance } from "@/lib/use-entrance";
import "./game-case.css";

export function Disc({ tag }: { tag: string }) {
    return (
        <div className="disc" aria-hidden="true">
            <div className="disc-print">
                <Image src="/wordmark-md.webp" alt="" width={560} height={293} sizes="220px" />
                <span>{tag}</span>
            </div>
            <i />
        </div>
    );
}

/** AnimeCaos as a boxed game, with the disc sliding out. Decorative. */
export default function GameCase({ eager = false }: { eager?: boolean }) {
    const t = useTranslations("about");
    const release = useRelease();
    const { ref, waiting } = useEntrance<HTMLDivElement>();

    return (
        <div className={waiting ? "game is-waiting" : "game"} ref={ref} aria-hidden="true">
            <Disc tag={release.tag} />
            <div className="game-case">
                <div className="game-cover">
                    <div className="game-band"><span>AnimeCaos</span><span>{release.tag}</span></div>
                    <div className="game-art">
                        <Image className="game-logo" src="/wordmark-md.webp" alt="" width={560} height={293} sizes="320px" loading={eager ? "eager" : "lazy"} />
                        <Mascot name="wink" size={460} sizes="(max-width: 767px) 370px, 460px" eager={eager} />
                    </div>
                    <div className="game-foot"><BrandRow names={["windows", "linux", "android"]} /><b>{t("spec_price_val")}</b></div>
                </div>
            </div>
        </div>
    );
}
