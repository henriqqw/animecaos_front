import Image from "next/image";

/** Intrinsic sizes of the files in public/mascot (trimmed to the artwork). */
const MASCOTS = {
    bug: [635, 640],
    curious: [634, 640],
    heart: [640, 638],
    kiss: [596, 640],
    mini: [439, 640],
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

/** Decorative: the text around it always says what matters, so it stays out of the accessibility tree. */
export default function Mascot({ name, size, sizes, eager = false, className = "" }: MascotProps) {
    const [width, height] = MASCOTS[name];
    return (
        <Image
            src={`/mascot/${name}.webp`}
            alt=""
            width={width}
            height={height}
            sizes={sizes ?? `${size}px`}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            draggable={false}
            className={`mascot ${className}`.trim()}
        />
    );
}
