"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const MS_PER_LETTER = 28;
const subscribe = () => () => {};

interface DialogTextProps {
    text: string;
    /** Keeps the line empty until its scene is on screen. */
    waiting?: boolean;
}

/** A line of dialogue from an old game: typed letter by letter, then dots that keep blinking.
 *  A click shows the rest at once. Screen readers get the whole sentence straight away.
 *  Give it a `key` that changes with the text, so each line starts from the beginning. */
export default function DialogText({ text, waiting = false }: DialogTextProps) {
    // The server sends the full line, so it can be read without JavaScript.
    const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
    const [typed, setTyped] = useState(hydrated ? 0 : Infinity);
    const [skipped, setSkipped] = useState(false);
    // The dots take the place of the full stop.
    const line = text.replace(/\.$/, "");

    useEffect(() => {
        if (waiting || skipped) return;
        let frame = 0;
        let start: number | undefined;
        const tick = (now: number) => {
            start ??= now;
            const count = Math.floor((now - start) / MS_PER_LETTER);
            setTyped(count);
            if (count < line.length) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [line, skipped, waiting]);

    const shown = skipped ? line.length : waiting ? 0 : Math.min(typed, line.length);
    return (
        <p className="dialog-text" onClick={() => setSkipped(true)}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {line.slice(0, shown)}
                {/* The rest already takes its place, so words never jump to the next line while being typed. */}
                <span className="dialog-rest">{line.slice(shown)}</span>
                <span className={shown === line.length ? "dialog-dots" : "dialog-rest"}><i>.</i><i>.</i><i>.</i></span>
            </span>
        </p>
    );
}
