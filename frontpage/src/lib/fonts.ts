import localFont from "next/font/local";

// Self-hosted and preloaded: no request to Google and no render-blocking stylesheet.
// Both files hold only the Latin characters the site uses, so they stay out of the hero image's way:
// a new language with other letters needs new files.
/** JetBrains Mono (SIL Open Font License 1.1), weights 400 to 700, without the coding ligatures. */
const mono = localFont({ src: "../assets/jetbrains-mono.woff2", weight: "400 700", variable: "--font-mono", display: "swap" });
const pixels = localFont({ src: "../assets/bold-pixels.woff2", weight: "400 900", variable: "--font-pixels", display: "swap" });

export const fontVariables = `${mono.variable} ${pixels.variable}`;
