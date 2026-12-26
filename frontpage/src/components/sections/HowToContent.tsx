"use client";

import { useEffect, useState, type AnimationEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Mascot from "@/components/ui/Mascot";
import { localizePath } from "@/lib/locale-paths";

const stepSequence = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12, delayChildren: 0.08 },
    },
};

const stepReveal = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.38, ease: "easeOut" as const },
    },
};

// Let the staggered entrance settle before the tour starts.
const TOUR_START_DELAY_MS = 900;

export default function HowToContent() {
    const t = useTranslations("howto");
    const locale = useLocale();
    const steps = t.raw("steps") as Array<{ num: string; title: string; desc: string }>;

    // Tour: phases 0..n-1 walk the steps, phase n spotlights the download button, then it loops.
    // CSS animations are the clock (.howto-step-progress / .howto-cta in globals.css) and each phase
    // advances on `animationend`, so hover-to-pause, background tabs and reduced motion need no extra code.
    const ctaPhase = steps.length;
    const [phase, setPhase] = useState(0);
    const [running, setRunning] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => setRunning(true), TOUR_START_DELAY_MS);
        return () => window.clearTimeout(timer);
    }, []);

    const onStepProgressEnd = (e: AnimationEvent<HTMLSpanElement>) => {
        if (e.animationName === "howto-step-progress") setPhase((p) => p + 1);
    };

    const onSpotlightEnd = (e: AnimationEvent<HTMLAnchorElement>) => {
        if (e.animationName === "howto-cta-press") setPhase(0);
    };

    const stepState = (i: number) => (i < phase ? "is-done" : i === phase ? "is-current" : "is-upcoming");

    return (
        <div className="howto-page">
            <div className="container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="howto-page-header"
                >
                    <span className="about-kicker"><span /> QUICK START</span>
                    <h1 className="heading-lg">{t("title")}</h1>
                    <p>{t("sub")}</p>
                </motion.div>

                {/* Steps */}
                <div className="howto-stage">
                <Mascot name="curious" size={190} className="howto-mascot" />
                <motion.div
                    className={`howto-steps${running ? " is-running" : ""}`}
                    variants={stepSequence}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                >
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            variants={stepReveal}
                            className={`howto-step-card ${stepState(i)}`}
                            aria-current={i === phase ? "step" : undefined}
                        >
                            {/* Number */}
                            <div className="howto-step-number">{step.num}</div>

                            <div className="howto-step-copy">
                                <h3>{step.title}</h3>
                                <p>{step.desc}</p>
                            </div>

                            <span className="howto-step-progress" aria-hidden="true" onAnimationEnd={onStepProgressEnd} />
                        </motion.div>
                    ))}
                </motion.div>

                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={`howto-cta${phase === ctaPhase ? " is-spotlit" : ""}`}
                >
                    <Link
                        href={localizePath(locale, "/download")}
                        id="howto-download-btn"
                        data-analytics-channel="howto_cta"
                        data-umami-event="howto_cta_downloads"
                        className="btn btn-primary howto-download-button"
                        onAnimationEnd={onSpotlightEnd}
                    >
                        <Download size={18} />
                        {t("cta")}
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
