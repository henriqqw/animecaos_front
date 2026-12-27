"use client";

import { useEffect, useRef, useState } from "react";

/** Holds an entrance animation back until the element is reached.
 *  Starts as "not waiting", so nothing is ever hidden without JavaScript. */
export function useEntrance<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    const [waiting, setWaiting] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        const observer = new IntersectionObserver(([entry]) => {
            setWaiting(!entry.isIntersecting);
            if (entry.isIntersecting) observer.disconnect();
        }, { threshold: 0.25 });
        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return { ref, waiting };
}
