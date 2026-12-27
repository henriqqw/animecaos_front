"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/device";

/** Width of each strip the stub is cut into so it can bend. Whole pixels keep the letters aligned. */
const STRIP = 16;
/** One hole plus one paper bridge of the perforation (see --tear in globals.css). */
const BRIDGE = 15;
/** How steeply the loose side lifts, how long the bend is, and how far the stub ends up from the bill. */
const SLOPE = 0.11;
const BEND = 110;
const LIFT = 16;
/** Share of the scroll spent tearing; the rest is the stub coming loose. */
const TEARING = 0.8;

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const smooth = (value: number) => value * value * (3 - 2 * value);

/** Height of the paper at a distance from the tear: flat where it still holds, curved, then straight. */
const rise = (distance: number) => {
    if (distance <= 0) return 0;
    return distance < BEND ? (SLOPE * distance * distance) / (2 * BEND) : SLOPE * (distance - BEND / 2);
};

function pose(strips: HTMLElement, width: number, progress: number) {
    const bridges = Math.ceil(width / BRIDGE);
    const torn = clamp(progress / TEARING) * bridges;
    // The paper gives way one bridge at a time, from right to left.
    const tip = width * (1 - (Math.floor(torn) + smooth(torn % 1)) / bridges);
    const loose = smooth(clamp((progress - TEARING) / (1 - TEARING)));

    // Once nothing holds it, the bend relaxes into a plain rotation.
    strips.style.transform = `translateY(${-LIFT * loose}px) rotate(${-Math.atan(SLOPE) * loose}rad)`;
    // Every strip paints the same shadow along the bend, so it reads as one curved sheet.
    strips.style.setProperty("--bend", `${tip}px`);
    strips.style.setProperty("--shade", `${20 * (1 - loose)}%`);
    Array.from(strips.children, (child, index) => {
        const strip = child as HTMLElement;
        const from = index * STRIP - tip;
        const start = rise(from) * (1 - loose);
        const end = rise(from + STRIP) * (1 - loose);
        strip.style.transform = `matrix(1, ${(start - end) / STRIP}, 0, 1, 0, ${-start})`;
    });
}

/** The top of the bill. It tears off along the perforation as the page scrolls down and mends on the way up. */
export default function BillStub({ children }: { children: ReactNode }) {
    const stubRef = useRef<HTMLDivElement>(null);
    const stripsRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        const stub = stubRef.current;
        if (!stub) return;
        const observer = new ResizeObserver(() => setWidth(stub.offsetWidth));
        observer.observe(stub);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const stub = stubRef.current;
        const strips = stripsRef.current;
        if (!width || !stub || !strips) return;

        // Closed while the perforation is low on the screen, off while the whole stub still fits below the navbar.
        const target = () => {
            const line = stub.getBoundingClientRect().bottom / window.innerHeight;
            return clamp((0.78 - line) / 0.36);
        };
        let current = target();
        let last = 0;
        let frame = 0;
        pose(strips, width, current);

        const step = (now: number) => {
            const goal = target();
            const elapsed = last ? Math.min(now - last, 50) : 16;
            last = now;
            // With reduced motion the paper sticks to the scroll: nothing keeps moving after the visitor stops.
            current = reducedMotion ? goal : current + (goal - current) * (1 - Math.exp(-elapsed / 90));
            if (Math.abs(goal - current) < 0.0005) current = goal;
            pose(strips, width, current);
            frame = current === goal ? 0 : requestAnimationFrame(step);
            if (!frame) last = 0;
        };
        const wake = () => {
            if (!frame) frame = requestAnimationFrame(step);
        };
        window.addEventListener("scroll", wake, { passive: true });
        window.addEventListener("resize", wake);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", wake);
            window.removeEventListener("resize", wake);
        };
    }, [reducedMotion, width]);

    return (
        <div className="bill-stub" ref={stubRef}>
            <div className="bill-stub-face" style={width ? { opacity: 0 } : undefined}>{children}</div>
            {width > 0 && (
                <div className="bill-strips" ref={stripsRef} aria-hidden="true">
                    {Array.from({ length: Math.ceil(width / STRIP) }, (_, index) => (
                        <div key={index} style={{ left: index * STRIP }}>
                            <div className="bill-stub-face" style={{ left: -index * STRIP, width }}>{children}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
