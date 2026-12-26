"use client";

import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

interface ShotsLightboxProps {
    open: boolean;
    index: number;
    slides: { src: string; width: number; height: number; alt: string }[];
    onClose: () => void;
    onView: (index: number) => void;
}

/** In its own file so its code is only downloaded when someone enlarges a screenshot. */
export default function ShotsLightbox({ open, index, slides, onClose, onView }: ShotsLightboxProps) {
    return (
        <Lightbox
            open={open}
            index={index}
            close={onClose}
            slides={slides}
            plugins={[Zoom]}
            zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
            styles={{ container: { backgroundColor: "rgba(4, 6, 9, 0.95)" } }}
            animation={{ fade: 200, swipe: 300 }}
            on={{ view: ({ index }) => onView(index) }}
        />
    );
}
