import type { ReactNode } from "react";

const INK = "#0b0d11";
const PAPER = "#fffaf0";

/** In the order of howto.steps: download, search, episode, watch. */
const GLYPHS: ReactNode[] = [
    <path key="download" d="M18.5 9h7v9H32l-10 10l-10-10h6.5zM12 31h20v4.5H12z" fill={PAPER} />,
    <g key="search" fill="none" stroke={PAPER} strokeWidth="4.5"><circle cx="20" cy="19.5" r="7.5" /><path d="M25.5 25l8.5 8.5" /></g>,
    <path key="episode" d="M10 11h5.5v5H10zM18.5 11H34v5H18.5zM10 19.5h5.5v5H10zM18.5 19.5H34v5H18.5zM10 28h5.5v5H10zM18.5 28H34v5H18.5z" fill={PAPER} />,
    <path key="watch" d="M15 11l17 11l-17 11z" fill={PAPER} />,
];

/** Red tile with the hard shadow of the site's buttons. Decorative: the title beside it says the same. */
export default function StepIcon({ step }: { step: number }) {
    return (
        <svg className="step-icon" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M8 8h38v38H8z" fill={INK} />
            <rect x="3.5" y="3.5" width="37" height="37" fill="var(--icon-tile, #d11414)" stroke={INK} strokeWidth="3" />
            {GLYPHS[step]}
        </svg>
    );
}
