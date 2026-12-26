import Image from "next/image";

export function LinuxGlyph({ size = 14 }: { size?: number }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: "block", flexShrink: 0 }}>
            <path d="M12 2C9.5 2 8 4 8 6.5c0 1.5.4 2.8 1 3.8-.8.5-1.5 1.3-1.8 2.2C6.4 13.8 6 15 6 16c0 1.5.5 2.8 1.5 3.8.5.5 1 .8 1.5 1H15c.5-.2 1-.5 1.5-1C17.5 18.8 18 17.5 18 16c0-1-.4-2.2-1.2-3.5-.3-.9-1-1.7-1.8-2.2.6-1 1-2.3 1-3.8C16 4 14.5 2 12 2z" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <circle cx="10" cy="8" r="1" fill="currentColor" />
            <circle cx="14" cy="8" r="1" fill="currentColor" />
            <path d="M10 13c-.8.3-1.5.8-2 1.5M14 13c.8.3 1.5.8 2 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M9 19.5c-.5.3-1.2.5-2 .5M15 19.5c.5.3 1.2.5 2 .5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
    );
}

export function MacGlyph({ size = 14 }: { size?: number }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: "block", flexShrink: 0 }}>
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" fill="currentColor" />
        </svg>
    );
}

export function AndroidGlyph({ size = 14 }: { size?: number }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block", flexShrink: 0 }}>
            <path d="m17.5 9.6 1.9-3.3a.5.5 0 0 0-.9-.5l-1.9 3.4A11.4 11.4 0 0 0 12 8.2c-1.7 0-3.2.4-4.6 1L5.5 5.8a.5.5 0 0 0-.9.5l1.9 3.3A10.7 10.7 0 0 0 1 18h22a10.7 10.7 0 0 0-5.5-8.4ZM7 15.3a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Zm10 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z" />
        </svg>
    );
}

export function WindowsGlyph({ size = 14 }: { size?: number }) {
    return (
        <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ display: "block", flexShrink: 0 }}>
            <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
        </svg>
    );
}

/** The same logo files the app shows on its settings screen. */
const SERVICES = {
    anilist: { src: "/integrations/anilist.webp", width: 48, height: 48 },
    myanimelist: { src: "/integrations/myanimelist.webp", width: 96, height: 96 },
    discord: { src: "/integrations/discord.svg", width: 65, height: 48 },
} as const;

const PLATFORMS = { windows: WindowsGlyph, linux: LinuxGlyph, android: AndroidGlyph } as const;

export type BrandName = keyof typeof SERVICES | keyof typeof PLATFORMS;

/** Decorative: always sits next to text that names the brand. */
export function BrandIcon({ name, size = 24 }: { name: BrandName; size?: number }) {
    if (name in PLATFORMS) {
        const Glyph = PLATFORMS[name as keyof typeof PLATFORMS];
        return <Glyph size={size} />;
    }
    const { src, width, height } = SERVICES[name as keyof typeof SERVICES];
    return <Image src={src} alt="" width={width} height={height} unoptimized style={{ width: size, height: size, objectFit: "contain", flexShrink: 0 }} />;
}

export function BrandRow({ names, className = "" }: { names: readonly BrandName[]; className?: string }) {
    return (
        <span className={`brand-row ${className}`.trim()} aria-hidden="true">
            {names.map((name) => <BrandIcon key={name} name={name} />)}
        </span>
    );
}
