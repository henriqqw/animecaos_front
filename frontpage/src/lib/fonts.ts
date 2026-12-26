import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";

// Self-hosted and preloaded: no request to Google and no render-blocking stylesheet.
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const pixels = localFont({ src: "../assets/bold-pixels.ttf", weight: "400 900", variable: "--font-pixels", display: "swap" });

export const fontVariables = `${mono.variable} ${pixels.variable}`;
