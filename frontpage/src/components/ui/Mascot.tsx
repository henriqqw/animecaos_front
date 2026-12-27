import type { ReactNode } from "react";
import Image from "next/image";

/** Intrinsic sizes of the files in public/mascot (trimmed to the artwork). */
const MASCOTS = {
    bug: [635, 640],
    wondering: [634, 640],
    heart: [640, 638],
    kiss: [596, 640],
    phone: [627, 640],
    reading: [640, 635],
    startup: [478, 640],
    terrified: [579, 640],
    waiting: [633, 640],
    wink: [1228, 1067],
} as const;

export type MascotName = keyof typeof MASCOTS;

interface MascotProps {
    name: MascotName;
    /** Largest width it is shown at, in CSS pixels. Used to pick the image size to download. */
    size: number;
    /** Full `sizes` value, for a mascot whose width changes with the screen. */
    sizes?: string;
    /** Load right away: for the first screen only. */
    eager?: boolean;
    className?: string;
}

/** The "?" over the wondering mascot, drawn in her image's coordinates.
 *  The groups turn the axes so it hops along its own tilt, from the point where the dot rests on her hair. */
function HoppingQuestion() {
    return (
        <svg className="mascot-extra" viewBox="0 0 634 640" aria-hidden="true">
            <g transform="translate(190 143) rotate(-25)">
                <g className="question-hop">
                    <g className="question-squash">
                        <g transform="rotate(25) translate(-184 -129)">
                            <image href="/mascot/question-dot.webp" x="167" y="83" width="54" height="48" />
                        </g>
                        <g transform="translate(0 -44)">
                            <g className="question-head">
                                <g transform="translate(0 44) rotate(25) translate(-184 -129)">
                                    <image href="/mascot/question-hook.webp" x="96" y="0" width="120" height="100" />
                                </g>
                            </g>
                        </g>
                    </g>
                </g>
            </g>
        </svg>
    );
}

/** The loading dots beside the waiting mascot: a bright head and its trail, going round. */
function LoadingDots() {
    return (
        <svg className="mascot-extra" viewBox="0 0 633 640" aria-hidden="true">
            <g transform="translate(544 169)">
                <g className="loading-ring">
                    {["#363636", "#6d6b69", "#dadad8"].map((shade, i) => (
                        <circle key={shade} r="15.5" cy="-37" transform={`rotate(${i * 68})`} fill={shade} stroke="#000" strokeWidth="6" />
                    ))}
                </g>
            </g>
        </svg>
    );
}

/** Mascots with a moving part: it is cut out of `<name>-body.webp` and drawn on top. */
const MOVING: Partial<Record<MascotName, () => ReactNode>> = {
    wondering: HoppingQuestion,
    waiting: LoadingDots,
};

/** Decorative: the text around it always says what matters, so it stays out of the accessibility tree. */
export default function Mascot({ name, size, sizes, eager = false, className = "" }: MascotProps) {
    const [width, height] = MASCOTS[name];
    const Moving = MOVING[name];
    const classes = `mascot ${className}`.trim();
    const image = (
        <Image
            src={`/mascot/${Moving ? `${name}-body` : name}.webp`}
            alt=""
            width={width}
            height={height}
            sizes={sizes ?? `${size}px`}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            decoding={eager ? "sync" : "async"}
            draggable={false}
            className={Moving ? undefined : classes}
        />
    );
    if (!Moving) return image;
    return (
        <span className={`${classes} mascot-moving`} style={{ aspectRatio: `${width} / ${height}` }}>
            {image}
            <Moving />
        </span>
    );
}
