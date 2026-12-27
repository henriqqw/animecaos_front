"use client";

import { Download, Github, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { AniListGlyph, BrandIcon, DiscordGlyph, MyAnimeListGlyph } from "@/components/ui/BrandIcons";
import GameCase, { Disc } from "@/components/ui/GameCase";
import { localizePath } from "@/lib/locale-paths";
import { PAGES } from "@/lib/pages";
import { useRelease } from "@/lib/release/context";
import "./about.css";

const REPO_URL = "https://github.com/henriqqw/AnimeCaos";

const STACK = [
    { name: "Go", detail: "stack_go", icons: ["go"] },
    { name: "React + TypeScript", detail: "stack_frontend", icons: ["react", "typescript"] },
    { name: "Wails 2", detail: "stack_wails", icons: ["wails"] },
    // Media3 has no logo of its own: it is part of Android
    { name: "Kotlin + Media3", detail: "stack_android", icons: ["kotlin", "android"] },
    { name: "MPV + FFmpeg", detail: "stack_media", icons: ["mpv", "ffmpeg"] },
] as const;

const FEATURES: { id: "anime" | "manga" | "integrations" | "distribution"; art: ReactNode }[] = [
    { id: "anime", art: <Shot name="anime" /> },
    { id: "manga", art: <Shot name="manga-chapters" /> },
    { id: "integrations", art: <><AniListGlyph size={84} /><MyAnimeListGlyph size={104} /><DiscordGlyph size={92} /></> },
    { id: "distribution", art: <><BrandIcon name="windows" size={78} /><BrandIcon name="linux" size={92} /><BrandIcon name="android" size={92} /></> },
];

const SPECS = ["price", "ads", "platforms"] as const;

/** One past release, shown as a game on the shelf. */
type Version = { version: string; date: string; iso: string; label: string; note: string };

function Shot({ name }: { name: string }) {
    return <Image src={`/screenshots/mobile/${name}.webp`} alt="" width={1080} height={2400} sizes="(max-width: 767px) 100vw, 520px" />;
}

/** Official marks: Devicon (Go, React, TypeScript, Kotlin), Simple Icons (Wails, FFmpeg) and mpv's own file. */
function StackIcon({ name }: { name: string }) {
    if (name === "android") return <BrandIcon name="android" size={36} />;
    return <Image src={`/stack/${name}.svg`} alt="" width={36} height={36} unoptimized />;
}

function Logo() {
    return <Image src="/wordmark-sm.webp" alt="" width={240} height={126} />;
}

export default function AboutContent() {
    // The front cover's background comes from the CSS, where the browser would only find it late.
    preload("/pixel-break.svg", { as: "image", fetchPriority: "high" });
    const t = useTranslations("about");
    const locale = useLocale();
    const release = useRelease();
    const versions = t.raw("versions") as Version[];

    return (
        <div className="box">
            <section className="box-front" aria-labelledby="about-title">
                <div className="container box-front-inner">
                    <div className="box-copy">
                        <h1 id="about-title">{t("title")}</h1>
                        <p>{t("p1")}</p>
                        <div className="hero-actions">
                            <Link className="btn btn-primary" href={localizePath(locale, PAGES.download)}>
                                <Download size={20} aria-hidden="true" /> {t("release_btn", { version: release.tag })}
                            </Link>
                            <Link className="btn btn-ghost" href={localizePath(locale, PAGES.howto)} data-umami-event="about_howto">
                                <Play size={20} aria-hidden="true" /> {t("howto_btn")}
                            </Link>
                        </div>
                    </div>
                    <GameCase eager />
                </div>
            </section>

            <section className="box-back" aria-labelledby="about-features">
                <div className="container">
                    <h2 id="about-features">{t("features_title")}</h2>
                    <div className="back-case">
                        <div className="back-sheet">
                            <ul className="back-features">
                                {FEATURES.map(({ id, art }) => (
                                    <li key={id}>
                                        <div className={`back-shot back-shot--${id}`} aria-hidden="true">{art}</div>
                                        <h3>{t(`${id}_title`)}</h3>
                                        <p>{t(`${id}_desc`)}</p>
                                    </li>
                                ))}
                            </ul>
                            <div className="back-foot">
                                <dl>
                                    {SPECS.map((id) => (
                                        <div key={id}><dt>{t(`spec_${id}`)}</dt><dd>{t(`spec_${id}_val`)}</dd></div>
                                    ))}
                                </dl>
                                <div className="back-code" aria-hidden="true"><i /><span>animecaos.xyz</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="box-inside" aria-labelledby="about-stack">
                <div className="container">
                    <div className="box-heading">
                        <h2 id="about-stack">{t("tech_title")}</h2>
                        <p>{t("tech_sub")}</p>
                    </div>
                    <div className="open-case">
                        <div className="open-side">
                            <div className="booklet">
                                <div className="booklet-head"><Logo /><span>{release.tag}</span></div>
                                <dl>
                                    {STACK.map(({ name, detail, icons }) => (
                                        <div key={name}>
                                            <dt>{name}</dt>
                                            <dd>{t(detail)}</dd>
                                            <dd className="stack-icons" aria-hidden="true">
                                                {icons.map((icon) => <StackIcon key={icon} name={icon} />)}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                        <div className="open-side open-side--disc"><Disc tag={release.tag} /></div>
                    </div>
                </div>
            </section>

            <section className="box-shelf" aria-labelledby="about-history">
                <div className="container">
                    <h2 id="about-history">{t("history_title")}</h2>
                    <ol>
                        {versions.map(({ version, date, iso, label, note }) => (
                            <li key={version}>
                                <h3 className="spine">
                                    <span className="spine-logo" aria-hidden="true"><Logo /></span>
                                    <span className="spine-title">{label}</span>{" "}
                                    <span className="spine-version">{version}</span>
                                </h3>
                                <div className="spine-note">
                                    <time dateTime={iso}>{date}</time>
                                    <p>{note}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="box-open" aria-labelledby="about-open">
                <div className="container box-open-inner">
                    <MemoryCard label={t("open_title")} />
                    <div className="box-copy">
                        <h2 id="about-open">{t("open_heading")}</h2>
                        <p>{t("open_desc")}</p>
                        <div className="hero-actions">
                            <a className="btn btn-primary" href={REPO_URL} target="_blank" rel="noopener noreferrer">
                                <Github size={20} aria-hidden="true" /> {t("repo_link_label")}
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function MemoryCard({ label }: { label: string }) {
    return (
        <div className="memory" aria-hidden="true">
        <svg viewBox="0 0 300 380">
            <defs>
                <linearGradient id="mc-body" x2="1" y2="1"><stop stopColor="#3a3d43" /><stop offset=".4" stopColor="#1d1f23" /><stop offset="1" stopColor="#0c0d0f" /></linearGradient>
                <linearGradient id="mc-edge" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".35" /><stop offset=".2" stopColor="#fff" stopOpacity=".04" /></linearGradient>
            </defs>
            <path d="M22 8h256q12 0 12 12v300l-24 52H34L10 320V20Q10 8 22 8Z" fill="url(#mc-body)" />
            <path d="M22 9.5h256q10.5 0 10.5 10.5v300l-23.5 50.5H35L11.5 320V20Q11.5 9.5 22 9.5Z" fill="none" stroke="url(#mc-edge)" strokeWidth="3" />
            <rect x="36" y="36" width="228" height="204" rx="6" fill="#d11414" />
            <rect x="36" y="184" width="228" height="56" fill="#f4eddf" /><path d="M36 184h228" stroke="#0b0d11" strokeWidth="4" />
            <image href="/wordmark-md.webp" x="60" y="60" width="180" height="96" preserveAspectRatio="xMidYMid meet" />
            <path d="M60 270h180M60 284h180M60 298h180" stroke="#050506" strokeWidth="6" strokeLinecap="round" />
            <path d="M60 273.5h180M60 287.5h180M60 301.5h180" stroke="#fff" strokeOpacity=".09" strokeWidth="1.5" />
            <path d="M138 326h24l-12 16z" fill="#6b7079" />
        </svg>
        <span>{label}</span>
        </div>
    );
}
