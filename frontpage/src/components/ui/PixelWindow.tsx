import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

interface PixelWindowProps {
    title: string;
    /** Marks the title up as a heading, for windows that are a section of the page. */
    titleAs?: "span" | "h3";
    children: ReactNode;
    minimized?: boolean;
    onMinimize?: () => void;
    onClose?: () => void;
}

function WindowControl({
    label,
    glyph,
    onClick,
}: {
    label: string;
    glyph: string;
    onClick?: () => void;
}) {
    if (!onClick) {
        return <span aria-hidden="true">{glyph}</span>;
    }

    return (
        <button type="button" aria-label={label} onClick={onClick}>
            {glyph}
        </button>
    );
}

export default function PixelWindow({
    title,
    titleAs: Title = "span",
    children,
    minimized = false,
    onMinimize,
    onClose,
}: PixelWindowProps) {
    const t = useTranslations("window");
    return (
        <div className="pixel-window">
            <div className="pixel-window__titlebar">
                <div className="pixel-window__caption">
                    <span className="pixel-window__app-icon" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <i />
                    </span>
                    <Title>{title}</Title>
                </div>

                <div className="pixel-window__controls">
                    <WindowControl label={t("minimize")} glyph="_" onClick={onMinimize} />
                    <span aria-hidden="true">□</span>
                    <WindowControl label={t("close")} glyph="x" onClick={onClose} />
                </div>
            </div>

            {minimized ? <div className="pixel-window__minimized-body" /> : children}
        </div>
    );
}
