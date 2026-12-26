"use client";

import { ArrowUpRight, Download, Github } from "lucide-react";
import { Permanent_Marker } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { BrandIcon } from "@/components/ui/BrandIcons";
import Mascot from "@/components/ui/Mascot";
import { localizePath } from "@/lib/locale-paths";
import { useRelease } from "@/lib/release/context";
import "./about.css";

const REPO_URL = "https://github.com/henriqqw/AnimeCaos";

const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--font-marker" });

const STACK = [
    { name: "Go", detail: "stack_go" },
    { name: "React + TypeScript", detail: "stack_frontend" },
    { name: "Wails 2", detail: "stack_wails" },
    { name: "Kotlin + Media3", detail: "stack_android" },
    { name: "MPV + FFmpeg", detail: "stack_media" },
] as const;

const COVERS: { id: "anime" | "manga" | "integrations" | "distribution"; art: ReactNode }[] = [
    { id: "anime", art: <Shot name="library" /> },
    { id: "manga", art: <Shot name="manga-chapters" /> },
    { id: "integrations", art: <><BrandIcon name="anilist" size={92} /><BrandIcon name="myanimelist" size={92} /><BrandIcon name="discord" size={92} /></> },
    { id: "distribution", art: <><BrandIcon name="windows" size={84} /><BrandIcon name="linux" size={98} /><BrandIcon name="android" size={98} /></> },
];

function Shot({ name }: { name: string }) {
    return <Image src={`/screenshots/mobile/${name}.webp`} alt="" width={1080} height={2400} sizes="270px" />;
}

/** What is written on each tape. `old` is a name crossed out before the current one. */
type Tape = { version: string; date: string; label: string; old?: string; note: string };

export default function AboutContent() {
    const t = useTranslations("about");
    const locale = useLocale();
    const release = useRelease();
    const tapes = t.raw("tapes") as Tape[];

    return (
        <div className={`store ${marker.variable}`}>
            <section className="store-front" aria-labelledby="about-title">
                <div className="container store-front-inner">
                    <div className="store-copy">
                        <h1 id="about-title">{t("title")}</h1>
                        <p>{t("p1")}</p>
                        <div className="hero-actions">
                            <Link className="btn btn-primary" href={localizePath(locale, "/download")}>
                                <Download size={18} /> {t("release_btn", { version: release.tag })}
                            </Link>
                            <a className="btn btn-ghost" href={REPO_URL} target="_blank" rel="noopener noreferrer">
                                <Github size={18} /> GitHub <ArrowUpRight size={16} />
                            </a>
                        </div>
                    </div>
                    <Television tag={release.tag} />
                </div>
                <div className="store-top" />
            </section>

            <section className="store-shelf" aria-labelledby="about-tapes">
                <div className="container">
                    <h2 id="about-tapes">{t("tapes_title")}</h2>
                    <ol className="tapes">
                        {tapes.map((tape, i) => (
                            <li key={tape.version}>
                                <div className={`tape tape--${i + 1}`} aria-hidden="true">
                                    <span className="tape-sticker" />
                                    <span className="tape-strip">
                                        <span>{tape.old && <s>{tape.old}</s>} {tape.label}</span>
                                    </span>
                                    <span className="tape-strip tape-strip--small"><span>{tape.version}</span></span>
                                </div>
                                <div className="tape-note">
                                    <h3>{tape.version} <span>{tape.date}</span></h3>
                                    <p>{tape.note}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
                <div className="store-top" />
            </section>

            <section className="store-inside" aria-labelledby="about-stack">
                <div className="container">
                    <div className="store-heading">
                        <h2 id="about-stack">{t("tech_title")}</h2>
                        <p>{t("tech_sub")}</p>
                    </div>
                    <div className="cassette">
                        <i /><i /><i /><i />
                        <div className="cassette-window"><Reel /></div>
                        <div className="cassette-label">
                            <p><span>AnimeCaos</span><span>{release.tag}</span></p>
                            <dl>
                                {STACK.map(({ name, detail }) => (
                                    <div key={name}><dt>{name}</dt><dd>{t(detail)}</dd></div>
                                ))}
                            </dl>
                        </div>
                        <div className="cassette-window"><Reel full /></div>
                        <div className="cassette-door"><span>{t("rewind")}</span></div>
                    </div>
                </div>
            </section>

            <section className="store-wall" aria-labelledby="about-features">
                <div className="container">
                    <h2 id="about-features">{t("features_title")}</h2>
                    <ul className="covers">
                        {COVERS.map(({ id, art }) => (
                            <li key={id}>
                                <div className={`cover cover--${id}`}>
                                    <div className="cover-art" aria-hidden="true">{art}</div>
                                    <h3>{t(`${id}_title`)}</h3>
                                </div>
                                <p>{t(`${id}_desc`)}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="store-counter" aria-labelledby="about-open">
                <div className="container store-counter-inner">
                    <div className="member">
                        <div className="member-head">
                            <span>{t("card_title")}</span>
                            <Image src="/wordmark-sm.webp" alt="AnimeCaos" width={240} height={126} />
                        </div>
                        <div className="member-photo"><Mascot name="wink" size={260} /></div>
                        <dl>
                            <div><dt>{t("card_name")}</dt><dd>{t("card_name_val")}</dd></div>
                            <div><dt>{t("card_fee")}</dt><dd>{t("card_fee_val")}</dd></div>
                            <div><dt>{t("card_fine")}</dt><dd>{t("card_fine_val")}</dd></div>
                        </dl>
                        <div className="member-foot"><i /><span>animecaos.xyz</span></div>
                        <span className="member-stamp">{t("open_title")}</span>
                    </div>
                    <div className="store-copy">
                        <h2 id="about-open">{t("open_heading")}</h2>
                        <p>{t("open_desc")}</p>
                        <div className="hero-actions">
                            <a className="btn btn-primary" href={REPO_URL} target="_blank" rel="noopener noreferrer">
                                <Github size={18} /> {t("repo_link_label")}
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function Television({ tag }: { tag: string }) {
    const screen = "M72 166Q286 140 500 166Q517 326 500 486Q286 512 72 486Q55 326 72 166Z";
    return (
        <svg className="tv" viewBox="0 0 720 640" aria-hidden="true">
            <defs>
                <linearGradient id="tv-body" x2="0" y2="1"><stop stopColor="#3b3d42" /><stop offset=".05" stopColor="#26282c" /><stop offset="1" stopColor="#131417" /></linearGradient>
                <radialGradient id="tv-glow" cy=".46" r=".75"><stop stopColor="#f0302a" /><stop offset=".5" stopColor="#c81417" /><stop offset="1" stopColor="#3d0508" /></radialGradient>
                <radialGradient id="tv-dark" r=".72"><stop offset=".55" stopOpacity="0" /><stop offset="1" stopOpacity=".6" /></radialGradient>
                <linearGradient id="tv-shine" x2=".7" y2="1"><stop stopColor="#fff" stopOpacity=".2" /><stop offset=".42" stopColor="#fff" stopOpacity=".03" /><stop offset=".43" stopColor="#fff" stopOpacity="0" /></linearGradient>
                <linearGradient id="tv-knob" x2="1" y2="1"><stop stopColor="#a9adb3" /><stop offset=".5" stopColor="#5a5e65" /><stop offset="1" stopColor="#2c2f34" /></linearGradient>
                <pattern id="tv-lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 .75h4" stroke="#000" strokeOpacity=".28" strokeWidth="1.5" /></pattern>
                <clipPath id="tv-clip"><path d={screen} /></clipPath>
            </defs>

            <g fill="none" strokeLinecap="round">
                <path d="M338 112 214 14M382 112 520 6" stroke="#0b0c0e" strokeWidth="8" />
                <path d="M338 112 214 14M382 112 520 6" stroke="#8d9198" strokeWidth="3.5" />
            </g>
            <circle cx="214" cy="14" r="6" fill="#a9adb3" /><circle cx="520" cy="7" r="6" fill="#a9adb3" />
            <path d="M306 122q6-30 54-30t54 30z" fill="#1a1c1f" />

            <path d="M70 540h70l-10 18H80zM580 540h70l-10 18h-50z" fill="#08090a" />
            <rect x="8" y="116" width="704" height="428" rx="20" fill="url(#tv-body)" stroke="#070809" strokeWidth="3" />
            <rect x="28" y="136" width="516" height="388" rx="26" fill="#0a0b0c" />
            <path d="M34 500V162q0-20 20-20h464" fill="none" stroke="#fff" strokeOpacity=".07" strokeWidth="2" />

            <path d={screen} fill="url(#tv-glow)" />
            <g clipPath="url(#tv-clip)">
                <image href="/wordmark.png" x="131" y="222" width="310" height="182" preserveAspectRatio="xMidYMid meet" />
                <g fill="#fff" fontFamily="var(--font-display)" fontSize="26">
                    <text x="104" y="206">PLAY</text><path d="M182 187l17 10-17 10z" />
                    <text x="468" y="206" textAnchor="end">{tag}</text>
                    <text x="104" y="466">SP</text>
                </g>
                <g className="tv-tracking"><path d="M50 146h480v18H50z" fill="#fff" fillOpacity=".09" /><path d="M50 151h210M300 157h180M90 162h120" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" /></g>
                <path d={screen} fill="url(#tv-lines)" /><path d={screen} fill="url(#tv-dark)" />
                <path d="M72 166Q286 140 500 166L300 500Q160 500 72 486Q55 326 72 166Z" fill="url(#tv-shine)" />
            </g>

            <path d="M560 138v384" stroke="#000" strokeWidth="3" /><path d="M563 138v384" stroke="#fff" strokeOpacity=".06" strokeWidth="2" />
            {[196, 296].map((y, i) => (
                <g key={y}>
                    <circle cx="636" cy={y} r="42" fill="#0c0d0f" />
                    <circle cx="636" cy={y} r="38" fill="none" stroke="#d8d2c4" strokeOpacity=".55" strokeWidth="5" strokeDasharray="1.5 8.5" />
                    <circle cx="636" cy={y} r="29" fill="url(#tv-knob)" />
                    <rect x="631" y={y - 29} width="10" height="58" rx="4" fill="#17181b" transform={`rotate(${i ? 118 : 32} 636 ${y})`} />
                </g>
            ))}
            <path d="M590 366h92M590 378h92M590 390h92M590 402h92M590 414h92M590 426h92M590 438h92M590 450h92" stroke="#050606" strokeWidth="5" strokeLinecap="round" />
            <circle cx="598" cy="492" r="6" fill="#ff3b30" /><circle cx="598" cy="492" r="12" fill="#ff3b30" fillOpacity=".22" />
            <rect x="630" y="480" width="52" height="24" rx="4" fill="#0c0d0f" /><rect x="633" y="482" width="46" height="18" rx="3" fill="#34373c" />

            <rect x="76" y="558" width="568" height="78" rx="5" fill="#191b1e" stroke="#070809" strokeWidth="3" />
            <path d="M80 562h560" stroke="#fff" strokeOpacity=".16" strokeWidth="2" />
            <rect x="100" y="578" width="290" height="32" rx="3" fill="#060707" /><path d="M104 594h282" stroke="#24272b" strokeWidth="2" />
            <rect x="410" y="576" width="112" height="38" rx="3" fill="#120304" />
            <text className="tv-clock" x="466" y="605" textAnchor="middle" fill="#ff4a3d" fontFamily="var(--font-display)" fontSize="28">12:00</text>
            {[540, 574, 608].map((x) => <rect key={x} x={x} y="584" width="26" height="14" rx="2" fill="#3a3d43" />)}
        </svg>
    );
}

/** One tape reel. The full one holds what was already played. */
function Reel({ full = false }: { full?: boolean }) {
    return (
        <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r={full ? 97 : 72} fill="#1d0f0b" />
            {(full ? [93, 87, 81, 75, 69, 63] : [68, 63, 58]).map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#3a2119" strokeWidth="1.5" />)}
            <g className="reel-hub">
                <circle cx="100" cy="100" r="50" fill="#e9e4d8" /><circle cx="100" cy="100" r="50" fill="none" stroke="#a49d8d" strokeWidth="3" />
                <circle cx="100" cy="100" r="25" fill="#0d0e10" />
                {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M95 72h10v13H95z" fill="#e9e4d8" transform={`rotate(${a} 100 100)`} />)}
                {[30, 150, 270].map((a) => <circle key={a} cx="100" cy="62" r="4.5" fill="#a49d8d" transform={`rotate(${a} 100 100)`} />)}
            </g>
        </svg>
    );
}
