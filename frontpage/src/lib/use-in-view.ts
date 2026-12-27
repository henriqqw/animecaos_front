"use client";

import { useEffect, useState, type RefObject } from "react";

/** Whether the element is on screen. With `once`, it stays true after the first time. */
export function useInView(ref: RefObject<HTMLElement | null>, { amount = 0, once = false } = {}): boolean {
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        const observer = new IntersectionObserver(([entry]) => {
            setInView(entry.isIntersecting);
            if (once && entry.isIntersecting) observer.disconnect();
        }, { threshold: amount });
        observer.observe(element);
        return () => observer.disconnect();
    }, [ref, amount, once]);

    return inView;
}
