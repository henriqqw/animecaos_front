"use client";

import { useSyncExternalStore } from "react";

export type DeviceKind = "desktop" | "mobile";

function detectDevice(): DeviceKind {
    const nav = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
    if (nav.userAgentData?.mobile) return "mobile";
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(nav.userAgent)) return "mobile";
    // iPadOS identifies itself as a Mac; touch points tell them apart.
    if (/Macintosh/.test(nav.userAgent) && nav.maxTouchPoints > 1) return "mobile";
    return "desktop";
}

const subscribe = () => () => {};
const serverSnapshot = (): DeviceKind => "desktop";

/** The visitor's kind of device. Pages are static, so the server always renders "desktop". */
export function useDeviceKind(): DeviceKind {
    return useSyncExternalStore(subscribe, detectDevice, serverSnapshot);
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
    const query = window.matchMedia(REDUCED_MOTION);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
}

/** Like framer-motion's hook, but its first client render matches the static HTML. */
export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
}
