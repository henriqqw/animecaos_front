"use client";

import Script from "next/script";
import { Instagram, Twitter } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type ReactNode } from "react";

const INSTAGRAM_HANDLE = "getanimecaos";

type Twttr = {
    ready: (callback: (twttr: Twttr) => void) => void;
    widgets: {
        createTweet: (id: string, target: HTMLElement, options: Record<string, string | boolean>) => Promise<HTMLElement | undefined>;
    };
};

/** One manga panel: the network's name, its latest posts and the follow button. */
function NetworkPanel({ name, icon, handle, href, children }: {
    name: string;
    icon: ReactNode;
    handle: string;
    href: string;
    children: ReactNode;
}) {
    const t = useTranslations("social");
    return (
        <div className={`manga-panel manga-network manga-network--${name.toLowerCase()}`}>
            <div className="manga-network-bar">
                {icon}
                <h3>{name}</h3>
                <span>@{handle}</span>
            </div>
            <div className="manga-network-view">{children}</div>
            <a className="manga-network-follow" href={href} target="_blank" rel="noopener noreferrer">
                {t("follow", { network: name })}
            </a>
        </div>
    );
}

/** Posts from X, one under the other, each drawn by X's own widget. */
function XPosts({ ids, load }: { ids: string[]; load: boolean }) {
    const t = useTranslations("social");
    const locale = useLocale();
    const feedRef = useRef<HTMLDivElement>(null);
    const [scriptReady, setScriptReady] = useState(false);

    useEffect(() => {
        const twttr = (window as Window & { twttr?: Twttr }).twttr;
        const feed = feedRef.current;
        if (!scriptReady || !twttr || !feed) return;
        twttr.ready(({ widgets }) => {
            for (const slot of feed.querySelectorAll<HTMLElement>("[data-post]:not([data-state])")) {
                slot.dataset.state = "loading";
                widgets
                    .createTweet(slot.dataset.post!, slot, { theme: "dark", dnt: true, conversation: "none", align: "center", lang: locale })
                    // A deleted post resolves to nothing and leaves no gap.
                    .then((post) => { slot.dataset.state = post ? "ready" : "missing"; })
                    .catch(() => { slot.dataset.state = "missing"; });
            }
        });
    }, [ids, locale, scriptReady]);

    return (
        <>
            <div className="x-feed" ref={feedRef} role="region" aria-label={t("posts", { network: "Twitter" })} tabIndex={0}>
                {ids.map((id) => <div key={id} data-post={id} />)}
            </div>
            {load && <Script src="https://platform.twitter.com/widgets.js" strategy="afterInteractive" onReady={() => setScriptReady(true)} />}
        </>
    );
}

export default function SocialFeed({ xHandle, xPosts }: { xHandle: string; xPosts: string[] }) {
    const t = useTranslations("social");
    const sectionRef = useRef<HTMLElement>(null);
    // The networks' own code only loads once the visitor gets close to the section.
    const [near, setNear] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const watcher = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setNear(true);
            watcher.disconnect();
        }, { rootMargin: "800px 0px" });
        watcher.observe(section);
        return () => watcher.disconnect();
    }, []);

    return (
        <section className="manga-section" ref={sectionRef}>
            <div className="container manga-page">
                <div className="manga-panel manga-title">
                    <h2 className="heading-poster">{t("title")}</h2>
                    <p>{t("sub")}</p>
                </div>

                <NetworkPanel name="Twitter" icon={<Twitter size={22} aria-hidden="true" />} handle={xHandle} href={`https://x.com/${xHandle}`}>
                    <XPosts ids={xPosts} load={near} />
                </NetworkPanel>

                <NetworkPanel name="Instagram" icon={<Instagram size={22} aria-hidden="true" />} handle={INSTAGRAM_HANDLE} href={`https://www.instagram.com/${INSTAGRAM_HANDLE}/`}>
                    {/* The profile, not single posts: Instagram itself always puts the newest ones first. */}
                    {near && (
                        <iframe
                            src={`https://www.instagram.com/${INSTAGRAM_HANDLE}/embed/`}
                            title={t("posts", { network: "Instagram" })}
                            scrolling="no"
                        />
                    )}
                </NetworkPanel>
            </div>
        </section>
    );
}
