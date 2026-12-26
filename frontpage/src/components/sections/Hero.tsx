"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { Download, Github, ArrowRight, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import VariableProximity from "@/components/ui/VariableProximity";
import Mascot from "@/components/ui/Mascot";
import PixelWindow from "@/components/ui/PixelWindow";
import { useRelease } from "@/lib/release/context";
import { localizePath } from "@/lib/locale-paths";

const GITHUB_URL = "https://github.com/henriqqw/animecaos";

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: (delay = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] },
    }),
};

interface HeroProps {
    locale: string;
}

type TerminalLine = {
    text: string;
    color?: string;
    marginTop?: string;
};

export default function Hero({ locale }: HeroProps) {
    const t = useTranslations("hero");
    const windowT = useTranslations("window");
    const release = useRelease();
    const downloadPath = localizePath(locale, "/download");
    const terminalLines: TerminalLine[] = useMemo(() => {
        const [searching, checked, cover, audio, playing] = t.raw("terminal") as string[];
        return [
            { text: `# AnimeCaos ${release.tag}` },
            { text: searching },
            { text: checked, color: "#58a6ff", marginTop: "0.3rem" },
            { text: cover, color: "#3fb950" },
            { text: audio, color: "#3fb950" },
            { text: playing, marginTop: "0.5rem" },
        ];
    }, [release.tag, t]);
    const [typedLines, setTypedLines] = useState<string[]>(() => terminalLines.map(() => ""));
    // terminalLines changes when the release tag swaps from the fallback to the fetched one.
    // Resetting during render (not in the typing effect) restarts cleanly without a stale frame.
    const [typedFor, setTypedFor] = useState(terminalLines);
    if (typedFor !== terminalLines) {
        setTypedFor(terminalLines);
        setTypedLines(terminalLines.map(() => ""));
    }
    const [showCursor, setShowCursor] = useState(true);
    const [terminalWindowVisible, setTerminalWindowVisible] = useState(true);
    const [terminalWindowMinimized, setTerminalWindowMinimized] = useState(false);
    const variableProximityContainerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const cursorTimer = setInterval(() => {
            setShowCursor((prev) => !prev);
        }, 520);

        return () => clearInterval(cursorTimer);
    }, []);

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout> | undefined;
        let cancelled = false;
        let lineIndex = 0;
        let charIndex = 0;

        const typeNext = () => {
            if (cancelled) return;

            const fullLine = terminalLines[lineIndex].text;

            if (charIndex <= fullLine.length) {
                setTypedLines((prev) => {
                    const next = [...prev];
                    next[lineIndex] = fullLine.slice(0, charIndex);
                    return next;
                });
                charIndex += 1;
                timeout = setTimeout(typeNext, lineIndex === 0 ? 32 : 24);
                return;
            }

            lineIndex += 1;
            charIndex = 0;

            if (lineIndex < terminalLines.length) {
                timeout = setTimeout(typeNext, 180);
                return;
            }
        };

        typeNext();

        return () => {
            cancelled = true;
            if (timeout) clearTimeout(timeout);
        };
    }, [terminalLines]);

    const activeTypingLine = useMemo(() => {
        const idx = terminalLines.findIndex((line, i) => typedLines[i].length < line.text.length);
        return idx === -1 ? terminalLines.length - 1 : idx;
    }, [terminalLines, typedLines]);

    const headline1 = t("headline1");
    const headline2 = t("headline2");
    const headline3 = t("headline3");

    return (
        <section
            id="hero"
            className="hero-section"
            style={{
                position: "relative",
                zIndex: 1,
                isolation: "isolate",
                minHeight: "100dvh",
                display: "flex",
                alignItems: "center",
                paddingTop: "var(--hero-padding-top, 5rem)",
                paddingBottom: "var(--hero-padding-bottom, 5rem)",
                overflow: "hidden",
                WebkitMaskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.92) 84%, rgba(0,0,0,0.65) 92%, rgba(0,0,0,0) 100%)",
                maskImage:
                    "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.92) 84%, rgba(0,0,0,0.65) 92%, rgba(0,0,0,0) 100%)",
            }}
        >
            <div className="container" style={{ position: "relative", zIndex: 4 }}>
                <div
                    className="hero-content"
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: "var(--hero-content-gap, 2rem)",
                        maxWidth: 860,
                        margin: "0 auto",
                    }}
                >
                    <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
                        <Link href={`${downloadPath}#android`} className="hero-news" data-umami-event="hero_android_news">
                            <Smartphone size={15} aria-hidden="true" />
                            {t("new_android")}
                            <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        className="heading-xl"
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.1}
                        style={{
                            textShadow: "0 10px 30px rgba(0,0,0,0.55)",
                            lineHeight: 1.02,
                        }}
                    >
                        <div
                            ref={variableProximityContainerRef}
                            style={{
                                position: "relative",
                                display: "inline-flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: "0.02em",
                            }}
                        >
                            <VariableProximity
                                label={headline1}
                                className="hero-variable-line hero-variable-line-main"
                                fromFontVariationSettings="'wght' 500"
                                toFontVariationSettings="'wght' 700"
                                containerRef={variableProximityContainerRef}
                                radius={120}
                                falloff="linear"
                            />
                            <VariableProximity
                                label={headline2}
                                className="hero-variable-line hero-variable-line-accent"
                                fromFontVariationSettings="'wght' 500"
                                toFontVariationSettings="'wght' 700"
                                containerRef={variableProximityContainerRef}
                                radius={120}
                                falloff="linear"
                            />
                            {headline3 && (
                                <VariableProximity
                                    label={headline3}
                                    className="hero-variable-line hero-variable-line-main"
                                    fromFontVariationSettings="'wght' 500"
                                    toFontVariationSettings="'wght' 700"
                                    containerRef={variableProximityContainerRef}
                                    radius={120}
                                    falloff="linear"
                                />
                            )}
                        </div>
                    </motion.h1>

                    {/* Sub */}
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.55}
                        style={{
                            fontSize: "clamp(1rem, 2vw, 1.2rem)",
                            color: "rgba(240, 245, 255, 0.9)",
                            maxWidth: "var(--hero-sub-max-width, 580px)",
                            lineHeight: 1.65,
                            textShadow: "0 6px 20px rgba(0,0,0,0.5)",
                        }}
                    >
                        {t("sub")}
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.7}
                        style={{
                            display: "flex",
                            gap: "0.75rem",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.45))",
                        }}
                    >
                        <Link
                            href={downloadPath}
                            id="hero-download-btn"
                            data-umami-event="hero_download_cta"
                            className="btn btn-primary"
                            style={{
                                fontSize: "1rem",
                                padding: "0.85rem 1.75rem",
                                border: "1px solid rgba(255,255,255,0.18)",
                            }}
                        >
                            <Download size={18} />
                            {t("cta_download")}
                        </Link>
                        <a
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            id="hero-github-btn"
                            className="btn btn-ghost"
                            style={{
                                fontSize: "1rem",
                                padding: "0.85rem 1.75rem",
                                background: "rgba(10, 14, 22, 0.78)",
                                color: "#f8fbff",
                                border: "1px solid rgba(255,255,255,0.22)",
                                backdropFilter: "blur(8px)",
                            }}
                        >
                            <Github size={18} />
                            {t("cta_github")}
                        </a>
                    </motion.div>

                    {/* Platform support */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.78}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            fontSize: "0.78rem",
                            color: "rgba(200, 215, 240, 0.75)",
                            flexWrap: "wrap",
                            justifyContent: "center",
                        }}
                    >
                        <span>Windows</span>
                        <span style={{ opacity: 0.5 }}>·</span>
                        <span>Linux</span>
                        <span style={{ opacity: 0.5 }}>·</span>
                        <span>Android</span>
                    </motion.div>

                    {/* Version hint */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={0.85}
                    >
                        <Link
                            href={downloadPath}
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.4rem",
                                fontSize: "0.82rem",
                                color: "rgba(225, 234, 252, 0.86)",
                                textDecoration: "none",
                                transition: "color 0.2s",
                                textShadow: "0 4px 14px rgba(0,0,0,0.45)",
                            }}
                        >
                            {release.tag} — {t("cta_version")}
                            <ArrowRight size={13} />
                        </Link>
                    </motion.div>

                    {/* App preview card */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        animate="visible"
                        custom={1}
                        style={{ width: "100%", maxWidth: "var(--hero-window-max-width, 800px)", marginTop: "var(--hero-window-margin-top, 1rem)" }}
                    >
                        {terminalWindowVisible ? (
                            <div className="hero-window">
                            <Mascot name="wink" size={170} className="hero-mascot" />
                            <PixelWindow
                                title="AnimeCaos - Console"
                                minimized={terminalWindowMinimized}
                                onMinimize={() => setTerminalWindowMinimized((prev) => !prev)}
                                onClose={() => setTerminalWindowVisible(false)}
                            >
                                <div className="code-block" style={{ textAlign: "left" }}>
                                    {terminalLines.map((line, i) => (
                                        <div
                                            key={`${line.text}-${i}`}
                                            style={{
                                                color: line.color,
                                                marginTop: line.marginTop,
                                                minHeight: "1.7em",
                                            }}
                                        >
                                            {i === 0 ? <span className="comment">{typedLines[i]}</span> : typedLines[i]}
                                            {i === activeTypingLine && showCursor ? (
                                                <span className="cmd" style={{ marginLeft: 2 }}>|</span>
                                            ) : null}
                                        </div>
                                    ))}
                                </div>
                            </PixelWindow>
                            </div>
                        ) : (
                            <button
                                type="button"
                                className="btn btn-ghost"
                                onClick={() => {
                                    setTerminalWindowVisible(true);
                                    setTerminalWindowMinimized(false);
                                }}
                                style={{ padding: "0.55rem 1rem", fontSize: "0.9rem" }}
                            >
                                {windowT("reopen")}
                            </button>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}


