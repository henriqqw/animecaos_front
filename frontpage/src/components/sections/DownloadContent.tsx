"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Download, Github, Check, Copy, AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";
import { AndroidGlyph, LinuxGlyph, MacGlyph, WindowsGlyph } from "@/components/ui/BrandIcons";
import Mascot from "@/components/ui/Mascot";
import { useRelease } from "@/lib/release/context";
import { FALLBACK_RELEASE, formatInstallerSize } from "@/lib/release/types";

const GITHUB_REPO = "https://github.com/henriqqw/AnimeCaos";
const GITHUB_RELEASES = `${GITHUB_REPO}/releases`;

const LINUX_DOWNLOAD_URL = "/api/download/linux";
const LINUX_FALLBACK_FILENAME = FALLBACK_RELEASE.linux_filename ?? "AnimeCaos-x86_64.AppImage";

const LABEL_STYLE: React.CSSProperties = {
    fontSize: "0.72rem",
    fontWeight: 700,
    color: "var(--text-subtle)",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
};

const PILL_STYLE: React.CSSProperties = {
    fontSize: "0.73rem",
    fontWeight: 600,
    color: "var(--text-subtle)",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid var(--border)",
    borderRadius: 0,
    padding: "0.22rem 0.7rem",
    whiteSpace: "nowrap",
};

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
        <button type="button" onClick={handle} className="btn btn-ghost" style={{ fontSize: "0.8rem", padding: "0.4rem 0.7rem", flexShrink: 0 }}>
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {t(copied ? "copied" : "copy")}
        </button>
    );
}

function CodeSection({ label, code, children }: { label: string; code: string; children: React.ReactNode }) {
    return (
        <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.8rem", marginBottom: "0.6rem" }}>
                <p style={LABEL_STYLE}>{label}</p>
                <CopyBtn text={code} />
            </div>
            <div className="code-block" style={{ overflowX: "auto", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{children}</div>
        </div>
    );
}

function ReqBox({ text }: { text: string }) {
    return (
        <div className="download-requirement" style={{
            background: "rgba(251, 191, 36, 0.06)",
            border: "1px solid rgba(251, 191, 36, 0.22)",
            borderRadius: 0,
            padding: "0.75rem 1rem",
            display: "flex",
            alignItems: "flex-start",
            gap: "0.55rem",
            fontSize: "0.85rem",
            color: "rgba(240, 245, 255, 0.85)",
            fontWeight: 500,
            lineHeight: 1.5,
        }}>
            <AlertTriangle size={15} style={{ color: "rgb(251, 191, 36)", flexShrink: 0, marginTop: "0.1rem" }} />
            {text}
        </div>
    );
}

export default function DownloadContent() {
    const t = useTranslations("download");
    const release = useRelease();
    const includes = t.raw("includes") as string[];
    const linuxFilename = release.linux_filename && /^[A-Za-z0-9][A-Za-z0-9._-]*\.AppImage$/i.test(release.linux_filename)
        ? release.linux_filename
        : LINUX_FALLBACK_FILENAME;
    const linuxRun = `chmod +x ${linuxFilename}\n./${linuxFilename}`;

    return (
        <div className="download-page">
            <div className="container">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="download-page-header"
                >
                    <div className="about-kicker">
                        <span />
                        <Download size={11} />
                        {t("version")} {release.tag}
                    </div>
                    <h1 className="heading-lg download-page-title">{t("title")}</h1>
                    <p>{t("lead")}</p>
                </motion.div>

                {/* Platform cards: two per row; each card is a 6-row subgrid so its sections line up */}
                <div className="download-platform-grid">

                    {/* === WINDOWS === */}
                    <motion.div
                        initial={{ opacity: 0, y: 32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="download-platform-card"
                    >
                        {/* Platform label */}
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                            <div className="feature-icon" style={{ width: 28, height: 28, margin: 0, flexShrink: 0 }}>
                                <WindowsGlyph size={13} />
                            </div>
                            <span style={LABEL_STYLE}>Windows</span>
                        </div>

                        {/* Title + subtitle */}
                        <div>
                            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.4rem" }}>{t("win_title")}</h2>
                            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("sub")}</p>
                        </div>

                        {/* Spec pills */}
                        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                            {[formatInstallerSize(release.windows_size_bytes), "Windows 10/11", "x64"].filter(Boolean).map(s => (
                                <span key={s} style={PILL_STYLE}>{s}</span>
                            ))}
                        </div>

                        {/* Includes */}
                        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
                            <p style={{ ...LABEL_STYLE, marginBottom: "0.9rem" }}>{t("includes_title")}</p>
                            <ul style={{ display: "flex", flexDirection: "column", gap: "0.6rem", listStyle: "none" }}>
                                {includes.map(text => (
                                    <li key={text} style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontSize: "0.875rem", color: "var(--text-muted)" }}>
                                        <Check size={13} style={{ color: "var(--accent)", flexShrink: 0 }} />
                                        {text}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* CTA: primary button row, then note + GitHub row (rows line up across cards) */}
                        <a
                            href={release.windows_url ?? "/api/download/windows"}
                            id="download-exe-btn"
                            data-umami-event="download_click"
                            data-umami-event-channel="download_page"
                            className="btn btn-primary"
                            style={{ justifyContent: "center", padding: "0.9rem 1.5rem" }}
                        >
                            <Download size={18} />
                            {t("btn")}
                        </a>
                        <div className="download-platform-actions">
                            <ReqBox text={t("note")} />
                            <a
                                href={GITHUB_REPO}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost"
                                style={{ fontSize: "0.875rem", justifyContent: "center" }}
                            >
                                <Github size={15} />
                                {t("github_btn")}
                            </a>
                        </div>
                    </motion.div>

                    {/* === ANDROID === */}
                    <motion.div
                        id="android"
                        initial={{ opacity: 0, y: 32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="download-platform-card download-platform-card--android"
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                            <div className="feature-icon" style={{ width: 28, height: 28, margin: 0, flexShrink: 0 }}>
                                <AndroidGlyph size={15} />
                            </div>
                            <span style={LABEL_STYLE}>Android</span>
                            <span className="download-new">{t("android_badge")}</span>
                        </div>

                        <div className="download-android-intro">
                            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.4rem" }}>{t("android_title")}</h2>
                            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("android_sub")}</p>
                        </div>
                        <Mascot name="phone" size={170} className="download-android-mascot" />

                        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                            {[formatInstallerSize(release.android_size_bytes), t("android_os"), "APK"].filter(Boolean).map(s => (
                                <span key={s} style={PILL_STYLE}>{s}</span>
                            ))}
                        </div>

                        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
                            <p style={{ ...LABEL_STYLE, marginBottom: "0.9rem" }}>{t("android_steps_title")}</p>
                            <ol className="download-steps">
                                {(t.raw("android_steps") as string[]).map(text => <li key={text}>{text}</li>)}
                            </ol>
                        </div>

                        <a
                            href={release.android_url ?? "/api/download/android"}
                            id="download-apk-btn"
                            data-umami-event="download_click"
                            data-umami-event-channel="download_page"
                            data-umami-event-platform="android"
                            className="btn btn-primary"
                            style={{ justifyContent: "center", padding: "0.9rem 1.5rem" }}
                        >
                            <Download size={18} />
                            {t("android_btn")}
                        </a>
                        <div className="download-platform-actions">
                            <ReqBox text={t("android_note")} />
                            <a
                                href={GITHUB_REPO}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost"
                                style={{ fontSize: "0.875rem", justifyContent: "center" }}
                            >
                                <Github size={15} />
                                {t("github_btn")}
                            </a>
                        </div>
                    </motion.div>

                    {/* === LINUX === */}
                    <motion.div
                        initial={{ opacity: 0, y: 32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="download-platform-card"
                    >
                        {/* Platform label */}
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                            <div className="feature-icon" style={{ width: 28, height: 28, margin: 0, flexShrink: 0 }}>
                                <LinuxGlyph size={13} />
                            </div>
                            <span style={LABEL_STYLE}>Linux</span>
                        </div>

                        {/* Title + subtitle */}
                        <div>
                            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.4rem" }}>{t("linux_title")}</h2>
                            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("linux_sub")}</p>
                        </div>

                        {/* Spec pills */}
                        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                            {["Linux x86_64", "AppImage"].map(s => (
                                <span key={s} style={PILL_STYLE}>{s}</span>
                            ))}
                        </div>

                        {/* Run instructions */}
                        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                            <CodeSection label={t("linux_run_label")} code={linuxRun}>
                                <div><span className="cmd">chmod</span>{` +x ${linuxFilename}`}</div>
                                <div><span className="cmd">{`./${linuxFilename}`}</span></div>
                            </CodeSection>
                        </div>

                        {/* CTA: primary button row, then note + GitHub row (rows line up across cards) */}
                        <a
                            href={release.linux_url ?? LINUX_DOWNLOAD_URL}
                            id="download-appimage-btn"
                            data-umami-event="download_click"
                            data-umami-event-channel="download_page"
                            className="btn btn-primary"
                            style={{ justifyContent: "center", padding: "0.9rem 1.5rem" }}
                        >
                            <Download size={18} />
                            {t("linux_btn")}
                        </a>
                        <div className="download-platform-actions">
                            <ReqBox text={t("linux_note")} />
                            <a
                                href={GITHUB_REPO}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost"
                                style={{ fontSize: "0.875rem", justifyContent: "center" }}
                            >
                                <Github size={15} />
                                {t("github_btn")}
                            </a>
                        </div>
                    </motion.div>

                    {/* === macOS === */}
                    <motion.div
                        initial={{ opacity: 0, y: 32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="download-platform-card"
                    >
                        {/* Platform label */}
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                            <div className="feature-icon" style={{ width: 28, height: 28, margin: 0, flexShrink: 0 }}>
                                <MacGlyph size={13} />
                            </div>
                            <span style={LABEL_STYLE}>macOS</span>
                        </div>

                        {/* Title + subtitle */}
                        <div>
                            <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.4rem" }}>{t("mac_title")}</h2>
                            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{t("mac_sub")}</p>
                        </div>

                        {/* Status pill */}
                        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                            <span style={PILL_STYLE}>{t("mac_status")}</span>
                        </div>

                        {/* Why there's no build: v3 (Go + Wails) ships for Windows and Linux only */}
                        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}>
                            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.7 }}>{t("mac_body")}</p>
                            <Mascot name="waiting" size={130} className="download-mac-mascot" />
                        </div>

                        {/* No download on macOS: an empty button row keeps the rows below aligned */}
                        <div className="download-platform-spacer" aria-hidden="true" />
                        <div className="download-platform-actions">
                            <ReqBox text={t("mac_note")} />
                            <a
                                href={GITHUB_RELEASES}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-ghost"
                                style={{ fontSize: "0.875rem", justifyContent: "center" }}
                            >
                                <Github size={15} />
                                {t("mac_btn")}
                            </a>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
