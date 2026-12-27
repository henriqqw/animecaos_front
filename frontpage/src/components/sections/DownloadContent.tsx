"use client";

import { useState, type ReactNode } from "react";
import { ArrowDown, Check, Copy, Download, Github } from "lucide-react";
import { useTranslations } from "next-intl";
import { preload } from "react-dom";
import { AndroidGlyph, LinuxGlyph, MacGlyph, WindowsGlyph } from "@/components/ui/BrandIcons";
import DownloadStarted from "@/components/sections/DownloadStarted";
import Mascot from "@/components/ui/Mascot";
import { useRelease } from "@/lib/release/context";
import { FALLBACK_RELEASE, formatInstallerSize } from "@/lib/release/types";
import "./pages.css";

const GITHUB_REPO = "https://github.com/henriqqw/AnimeCaos";
const LINUX_FALLBACK_FILENAME = FALLBACK_RELEASE.linux_filename ?? "AnimeCaos-x86_64.AppImage";

function CopyBtn({ text }: { text: string }) {
    const t = useTranslations("download");
    const [copied, setCopied] = useState(false);
    const handle = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch { /* ignore */ }
    };
    return (
        <button type="button" onClick={handle} className="guide-copy">
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span aria-live="polite">{t(copied ? "copied" : "copy")}</span>
        </button>
    );
}

interface PlatformRowProps {
    id: string;
    icon: ReactNode;
    name: string;
    specs: (string | null)[];
    text: string;
    action: ReactNode;
}

function PlatformRow({ id, icon, name, specs, text, action }: PlatformRowProps) {
    return (
        <li id={id} className="ledger-row ledger-platform">
            <span className="ledger-icon">{icon}</span>
            <div>
                <h3>{name}</h3>
                <small>{specs.filter(Boolean).join(" · ")}</small>
            </div>
            <p>{text}</p>
            {action}
        </li>
    );
}

export default function DownloadContent() {
    // The hero's background comes from the CSS, where the browser would only find it late.
    preload("/download-room.svg", { as: "image", fetchPriority: "high" });
    const t = useTranslations("download");
    const release = useRelease();
    const windowsUrl = release.windows_url ?? "/api/download/windows";
    const androidUrl = release.android_url ?? "/api/download/android";
    const linuxFilename = release.linux_filename && /^[A-Za-z0-9][A-Za-z0-9._-]*\.AppImage$/i.test(release.linux_filename)
        ? release.linux_filename
        : LINUX_FALLBACK_FILENAME;
    const linuxRun = `chmod +x ${linuxFilename}\n./${linuxFilename}`;

    return (
        <>
            <section className="hero poster poster--download" aria-labelledby="download-title">
                <div className="container hero-inner">
                    <div className="hero-copy">
                        <h1 id="download-title" className="hero-title">{t("title")}</h1>
                        <p className="hero-sub">{t("lead")}</p>
                        {/* A phone or tablet gets the APK as its main button (see .for-touch in pages.css) */}
                        <div className="hero-actions">
                            <a
                                href={windowsUrl}
                                data-download="windows"
                                data-umami-event="download_click"
                                data-umami-event-channel="download_hero"
                                className="btn btn-primary for-desktop"
                            >
                                <WindowsGlyph size={20} />
                                {t("btn")}
                            </a>
                            <a
                                href={androidUrl}
                                data-download="android"
                                data-umami-event="download_click"
                                data-umami-event-channel="download_hero"
                                data-umami-event-platform="android"
                                className="btn btn-primary for-touch"
                            >
                                <AndroidGlyph size={22} />
                                {t("android_btn")}
                            </a>
                            <a href="#download-all" className="btn btn-ghost">
                                <ArrowDown size={20} aria-hidden="true" />
                                {t("others")}
                            </a>
                        </div>
                        <p className="poster-note for-desktop">{t("also", { version: release.tag })}</p>
                        <p className="poster-note for-touch">{t("also_touch", { version: release.tag })}</p>
                    </div>
                    <Mascot name="phone" size={700} sizes="(max-width: 768px) 360px, min(54vw, 700px)" eager className="hero-mascot" />
                </div>
            </section>

            <section className="ledger" aria-labelledby="download-all">
                <div className="container">
                    <h2 id="download-all">{t("all_title")}</h2>
                    <ul>
                        <PlatformRow
                            id="windows"
                            icon={<WindowsGlyph size={40} />}
                            name="Windows"
                            specs={[formatInstallerSize(release.windows_size_bytes), "Windows 10/11", "x64"]}
                            text={`${t("sub")} ${t("note")}`}
                            action={
                                <a
                                    href={windowsUrl}
                                data-download="windows"
                                    id="download-exe-btn"
                                    data-umami-event="download_click"
                                    data-umami-event-channel="download_page"
                                    aria-label={t("btn")}
                                    className="btn btn-primary"
                                >
                                    <Download size={20} aria-hidden="true" />
                                    {t("get")}
                                </a>
                            }
                        />
                        <PlatformRow
                            id="android"
                            icon={<AndroidGlyph size={46} />}
                            name="Android"
                            specs={[formatInstallerSize(release.android_size_bytes), t("android_os")]}
                            text={t("android_sub")}
                            action={
                                <a
                                    href={androidUrl}
                                data-download="android"
                                    id="download-apk-btn"
                                    data-umami-event="download_click"
                                    data-umami-event-channel="download_page"
                                    data-umami-event-platform="android"
                                    aria-label={t("android_btn")}
                                    className="btn btn-primary"
                                >
                                    <Download size={20} aria-hidden="true" />
                                    {t("get_apk")}
                                </a>
                            }
                        />
                        <PlatformRow
                            id="linux"
                            icon={<LinuxGlyph size={48} />}
                            name="Linux"
                            specs={[formatInstallerSize(release.linux_size_bytes), "AppImage", "x86_64"]}
                            text={t("linux_sub")}
                            action={
                                <a
                                    href={release.linux_url ?? "/api/download/linux"}
                                    data-download="linux"
                                    id="download-appimage-btn"
                                    data-umami-event="download_click"
                                    data-umami-event-channel="download_page"
                                    aria-label={`${t("get")} Linux`}
                                    className="btn btn-primary"
                                >
                                    <Download size={20} aria-hidden="true" />
                                    {t("get")}
                                </a>
                            }
                        />
                        <PlatformRow
                            id="macos"
                            icon={<MacGlyph size={42} />}
                            name="macOS"
                            specs={[t("mac_status")]}
                            text={`${t("mac_sub")} ${t("mac_note")}`}
                            action={
                                <a href={`${GITHUB_REPO}/releases`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                                    <Github size={20} aria-hidden="true" />
                                    {t("mac_btn")}
                                </a>
                            }
                        />
                    </ul>
                </div>
            </section>

            <div className="guide">
                <div className="container">
                    <section aria-labelledby="guide-android">
                        <h2 id="guide-android">{t("android_how")}</h2>
                        <ol>
                            {(t.raw("android_steps") as string[]).map((text) => <li key={text}>{text}</li>)}
                        </ol>
                        <p>{t("android_note")}</p>
                    </section>
                    <div>
                        <section aria-labelledby="guide-linux">
                            <h2 id="guide-linux">{t("linux_how")}</h2>
                            <p>{t("linux_note")}</p>
                            <div className="guide-code">
                                <pre>{linuxRun}</pre>
                                <CopyBtn text={linuxRun} />
                            </div>
                        </section>
                        <section aria-labelledby="guide-includes">
                            <h2 id="guide-includes">{t("includes_title")}</h2>
                            <ul>
                                {(t.raw("includes") as string[]).map((text) => <li key={text}>{text}</li>)}
                            </ul>
                        </section>
                    </div>
                </div>
            </div>
            <DownloadStarted />
        </>
    );
}
