"use client";

import { useEffect, useRef, useState, type AnimationEvent, type CSSProperties, type FocusEvent, type ReactNode } from "react";

interface GameMenuItem {
    key: string;
    label: ReactNode;
    /** Makes the item a link. Without it, the item is a button that calls `onPick`. */
    href?: string;
    /** Extra attributes, such as analytics data. */
    attributes?: Record<string, string>;
}

interface GameMenuProps {
    items: GameMenuItem[];
    /** The open item, for menus that keep one open. The cursor goes back to it when the pointer leaves. */
    current?: number;
    onPick?: (index: number) => void;
    label?: string;
}

/** An old game menu. The menu owns its single cursor, which stays on the last item pointed at,
 *  so crossing the gap between two items never makes it jump away. */
export default function GameMenu({ items, current, onPick, label }: GameMenuProps) {
    const menuRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLSpanElement>(null);
    const [pointed, setPointed] = useState<number | null>(null);
    const [picked, setPicked] = useState<number | null>(null);
    const at = pointed ?? current ?? 0;

    useEffect(() => {
        const menu = menuRef.current;
        const cursor = cursorRef.current;
        if (!menu || !cursor) return;
        const place = () => {
            const item = menu.children[at] as HTMLElement;
            cursor.style.transform = `translate(${item.offsetLeft}px, ${item.offsetTop + item.offsetHeight / 2}px)`;
        };
        place();
        // The first placement is instant; from then on the cursor travels.
        const frame = requestAnimationFrame(() => { cursor.dataset.ready = "true"; });
        const observer = new ResizeObserver(place);
        observer.observe(menu);
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [at]);

    // A menu with nothing open remembers the last item instead.
    const release = () => { if (current !== undefined) setPointed(null); };

    return (
        <div
            ref={menuRef}
            className="ask-options ask-menu"
            role={label ? "navigation" : undefined}
            aria-label={label}
            onPointerLeave={release}
            onBlur={release}
        >
            {items.map(({ key, label: text, href, attributes }, i) => {
                const props = {
                    ...attributes,
                    className: "menu-item",
                    style: { "--i": i } as CSSProperties,
                    "data-cursor": i === at || undefined,
                    "data-pointed": i === pointed || undefined,
                    "data-picked": i === picked || undefined,
                    onPointerEnter: () => setPointed(i),
                    onFocus: (e: FocusEvent) => { if (e.currentTarget.matches(":focus-visible")) setPointed(i); },
                    onAnimationEnd: (e: AnimationEvent) => { if (e.animationName === "menu-pick") setPicked(null); },
                    onClick: () => {
                        setPicked(i);
                        onPick?.(i);
                    },
                };
                const content = <span className="menu-label">{text}</span>;
                return href
                    ? <a key={key} href={href} {...props}>{content}</a>
                    : <button key={key} type="button" aria-pressed={i === current} {...props}>{content}</button>;
            })}
            <span ref={cursorRef} className="menu-cursor" aria-hidden="true" />
        </div>
    );
}
