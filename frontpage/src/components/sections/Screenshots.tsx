"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Monitor, Pause, Play, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { useDeviceKind, usePrefersReducedMotion, type DeviceKind } from "@/lib/device";

const AUTOPLAY_MS = 5000;

// Same order as screenshots.desktop_shots / screenshots.mobile_shots in the messages.
const SHOTS: Record<DeviceKind, { src: string; width: number; height: number }[]> = {
    desktop: [
        { src: "/screenshots/Home.png", width: 1599, height: 858 },
        { src: "/screenshots/search_results.png", width: 1599, height: 856 },
        { src: "/screenshots/anime_page.png", width: 1599, height: 864 },
        { src: "/screenshots/my_list.png", width: 1599, height: 862 },
        { src: "/screenshots/historico.png", width: 1599, height: 865 },
        { src: "/screenshots/downloads.png", width: 1599, height: 860 },
        { src: "/screenshots/mangas.png", width: 1599, height: 862 },
        { src: "/screenshots/mangas_01.png", width: 1599, height: 868 },
    ],
    mobile: [
        "home", "search", "anime", "player", "catalog", "library",
        "history", "downloads", "manga", "manga-chapters", "reader", "settings",
    ].map((name) => ({
        src: `/screenshots/mobile/${name}.webp`,
        ...(name === "player" ? { width: 1800, height: 810 } : { width: 1080, height: 2400 }),
    })),
};

const DEVICES = [
    { kind: "mobile", icon: Smartphone },
    { kind: "desktop", icon: Monitor },
] as const;

/** Desktop window mockup. The captures carry their own title bar, which .app-window-view crops away. */
function AppWindow({ title, children }: { title: string; children: ReactNode }) {
    return (
        <span className="app-window">
            <span className="app-window-bar">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icon1.webp" alt="" width={16} height={16} />
                <span>{title}</span>
                <svg aria-hidden="true" viewBox="0 0 88 10" fill="none" stroke="currentColor">
                    <path d="M0 5.5h10M39.5.5h9v9h-9zM78 0l10 10M88 0 78 10" />
                </svg>
            </span>
            <span className="app-window-view">{children}</span>
        </span>
    );
}

export default function Screenshots() {
    const t = useTranslations("screenshots");
    const detected = useDeviceKind();
    const [choice, setChoice] = useState<DeviceKind | null>(null);
    const device = choice ?? detected;

    return (
        <section className="section shots" id="screenshots">
            <div className="container">
                <div className="shots-header">
                    <h2 className="heading-poster">{t("title")}</h2>
                    <p className="shots-sub">{t("sub")}</p>

                    <div className="shots-switch" role="group" aria-label={t("switch_label")}>
                        {DEVICES.map(({ kind, icon: Icon }) => (
                            <button
                                key={kind}
                                type="button"
                                aria-pressed={device === kind}
                                onClick={() => setChoice(kind)}
                                data-umami-event="screenshots_switch"
                                data-umami-event-device={kind}
                            >
                                <Icon size={17} aria-hidden="true" />
                                {t(kind)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Remounting on switch resets the position, the autoplay and the lightbox at once. */}
            <Gallery key={device} device={device} />
        </section>
    );
}

function Gallery({ device }: { device: DeviceKind }) {
    const t = useTranslations("screenshots");
    const copy = t.raw(`${device}_shots`) as { name: string; desc: string }[];
    const shots = SHOTS[device];

    const rootRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const chipsRef = useRef<HTMLDivElement>(null);
    const inView = useInView(rootRef, { amount: 0.4 });
    const reducedMotion = usePrefersReducedMotion();

    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [hovered, setHovered] = useState(false);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const autoplay = playing && !reducedMotion;

    const goTo = useCallback((index: number) => {
        const track = trackRef.current;
        const slide = track?.children[(index + shots.length) % shots.length] as HTMLElement | undefined;
        if (!track || !slide) return;
        track.scrollTo({
            left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
            behavior: reducedMotion ? "auto" : "smooth",
        });
    }, [reducedMotion, shots.length]);

    // Whatever moves the track (swipe, wheel, buttons), the slide nearest to the center is the active one.
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        let frame = 0;
        const update = () => {
            const center = track.scrollLeft + track.clientWidth / 2;
            const distances = Array.from(track.children, (el) => {
                const slide = el as HTMLElement;
                return Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
            });
            setActive(distances.indexOf(Math.min(...distances)));
        };
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        };
        track.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            track.removeEventListener("scroll", onScroll);
        };
    }, []);

    // Keeps the current chip visible on phones without scrolling the page itself.
    useEffect(() => {
        const chips = chipsRef.current;
        const chip = chips?.children[active] as HTMLElement | undefined;
        if (chips && chip) chips.scrollTo({ left: chip.offsetLeft - (chips.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
    }, [active]);

    useEffect(() => {
        if (!autoplay || !inView || hovered || lightboxOpen) return;
        const timer = window.setTimeout(() => goTo(active + 1), AUTOPLAY_MS);
        return () => window.clearTimeout(timer);
    }, [active, autoplay, goTo, hovered, inView, lightboxOpen]);

    // Once the visitor takes over, the gallery stops moving on its own.
    const choose = (index: number) => {
        setPlaying(false);
        goTo(index);
    };

    return (
        <motion.div
            ref={rootRef}
            className={`shots-gallery shots-gallery--${device}`}
            role="region"
            aria-roledescription="carousel"
            aria-label={t(`gallery_${device}`)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div className="shots-track" ref={trackRef} onPointerDown={() => setPlaying(false)}>
                {shots.map((shot, i) => {
                    const isActive = i === active;
                    const landscape = shot.width > shot.height;
                    const image = (
                        <Image
                            src={shot.src}
                            alt=""
                            width={shot.width}
                            height={shot.height}
                            sizes={device === "desktop" ? "(max-width: 768px) 88vw, 860px" : landscape ? "(max-width: 640px) 88vw, 600px" : "280px"}
                            draggable={false}
                        />
                    );
                    return (
                        <button
                            key={shot.src}
                            type="button"
                            className={`shots-slide${landscape ? " is-landscape" : ""}${isActive ? " is-active" : ""}`}
                            aria-label={t(isActive ? "open" : "go", { name: copy[i].name })}
                            onClick={() => {
                                if (!isActive) return choose(i);
                                setPlaying(false);
                                setLightboxOpen(true);
                            }}
                        >
                            {device === "desktop" ? (
                                <AppWindow title={`AnimeCaos - ${copy[i].name}`}>{image}</AppWindow>
                            ) : (
                                <span className="phone"><span className="phone-screen">{image}</span></span>
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="container">
                <div className="shots-panel">
                    <button type="button" className="shots-nav" aria-label={t("prev")} onClick={() => choose(active - 1)}>
                        <ChevronLeft size={20} />
                    </button>
                    <div className="shots-caption" aria-live={autoplay ? "off" : "polite"}>
                        <p>
                            <strong>{copy[active].name}</strong>
                            <span>{active + 1}/{shots.length}</span>
                        </p>
                        <p>{copy[active].desc}</p>
                    </div>
                    <button type="button" className="shots-nav" aria-label={t("next")} onClick={() => choose(active + 1)}>
                        <ChevronRight size={20} />
                    </button>
                </div>

                <div className="shots-index">
                    <div className="shots-chips" ref={chipsRef}>
                        {copy.map(({ name }, i) => (
                            <button key={name} type="button" aria-current={i === active} onClick={() => choose(i)}>
                                {name}
                            </button>
                        ))}
                    </div>
                    {!reducedMotion && (
                        <button
                            type="button"
                            className="shots-play"
                            aria-label={t(playing ? "pause" : "play")}
                            onClick={() => setPlaying((p) => !p)}
                        >
                            {playing ? <Pause size={15} /> : <Play size={15} />}
                        </button>
                    )}
                </div>
            </div>

            <Lightbox
                open={lightboxOpen}
                index={active}
                close={() => setLightboxOpen(false)}
                slides={shots.map((shot, i) => ({ ...shot, alt: `${copy[i].name}. ${copy[i].desc}` }))}
                plugins={[Zoom]}
                zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
                styles={{ container: { backgroundColor: "rgba(4, 6, 9, 0.95)" } }}
                animation={{ fade: 200, swipe: 300 }}
                on={{ view: ({ index }) => goTo(index) }}
            />
        </motion.div>
    );
}
