"use client";

import Script from "next/script";
import { Instagram, Twitter, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

// Newest first.
const TWITTER_POSTS: string[] = [
    "https://x.com/getanimecaos/status/2113003500531863716",
    "https://x.com/getanimecaos/status/2112763834502926785",
    "https://x.com/getanimecaos/status/2046959792153932043",
    "https://x.com/getanimecaos/status/2045256971670970830",
    "https://x.com/getanimecaos/status/2033694315550040305",
    "https://x.com/getanimecaos/status/2033693067526525116",
];

// Newest first. Use the canonical /p/ or /reel/ permalink: embed.js appends "embed/" to it,
// and the username-prefixed form (/getanimecaos/p/...) renders an empty 2px iframe.
const INSTAGRAM_POSTS: string[] = [
    "https://www.instagram.com/reel/De-G7XBzQrc/",
    "https://www.instagram.com/p/Dew83U7G6Ks/",
    "https://www.instagram.com/p/DeuSNWRG_zG/",
    "https://www.instagram.com/p/Der7cJcGQhj/",
];

const TWITTER_TWEET_IDS: string[] = TWITTER_POSTS
    .map((url) => url.match(/status\/(\d+)/)?.[1] ?? "")
    .filter(Boolean);

const TWITTER_HANDLE = "getanimecaos";
const INSTAGRAM_HANDLE = "getanimecaos";

type TwitterCreateTweet = (
    tweetId: string,
    target: HTMLElement,
    options: {
        align: "center";
        theme: "dark";
        dnt: boolean;
        conversation: "none";
        width: number;
        cards: "hidden";
    }
) => Promise<HTMLElement | null>;

type SocialWindow = Window & {
    twttr?: {
        widgets?: {
            createTweet?: TwitterCreateTweet;
        };
    };
    instgrm?: {
        Embeds?: {
            process: () => void;
        };
    };
};

/** One manga panel: network name and arrows on top, the current post, and the follow button. */
function NetworkPanel({ name, icon, href, index, total, onGo, children }: {
    name: string;
    icon: ReactNode;
    href: string;
    index: number;
    total: number;
    onGo: (index: number) => void;
    children: ReactNode;
}) {
    const t = useTranslations("social");
    return (
        <div className={`manga-panel manga-network manga-network--${name.toLowerCase()}`}>
            <div className="manga-network-bar">
                {icon}
                <h3>{name}</h3>
                <span aria-live="polite">{index + 1}/{total}</span>
                <button type="button" onClick={() => onGo(index - 1)} aria-label={`${t("prev")} (${name})`}>
                    <ChevronLeft size={20} />
                </button>
                <button type="button" onClick={() => onGo(index + 1)} aria-label={`${t("next")} (${name})`}>
                    <ChevronRight size={20} />
                </button>
            </div>
            <div className="manga-network-view">{children}</div>
            <a className="manga-network-follow" href={href} target="_blank" rel="noopener noreferrer">
                {t("follow", { network: name })}
            </a>
        </div>
    );
}

export default function SocialFeed() {
    const t = useTranslations("social");
    const twitterSlidesRef = useRef<(HTMLDivElement | null)[]>([]);

    const sectionRef = useRef<HTMLElement>(null);
    // The networks' scripts only load once the visitor gets close to the section.
    const [near, setNear] = useState(false);
    const [twIdx, setTwIdx] = useState(0);
    const [igIdx, setIgIdx] = useState(0);

    const twitterTotal = TWITTER_TWEET_IDS.length;
    const instagramTotal = INSTAGRAM_POSTS.length;

    const fitTweetIntoSquare = useCallback((slot: HTMLDivElement, tweetElement: HTMLElement) => {
        const attemptFit = (retry: number) => {
            const slotRect = slot.getBoundingClientRect();
            const tweetWidth = tweetElement.offsetWidth;
            const tweetHeight = tweetElement.offsetHeight;

            if (!slotRect.width || !slotRect.height || !tweetWidth || !tweetHeight) {
                if (retry < 8) {
                    window.setTimeout(() => attemptFit(retry + 1), 120);
                }
                return;
            }

            const scale = Math.min(
                1,
                slotRect.width / tweetWidth,
                slotRect.height / tweetHeight,
            );

            tweetElement.style.transformOrigin = "center center";
            tweetElement.style.transform = `scale(${scale})`;
        };

        attemptFit(0);
    }, []);

    const renderTwitterTweet = useCallback(async (index: number) => {
        const attemptRender = async (retry: number): Promise<void> => {
            const twttr = (window as SocialWindow).twttr;
            const tweetId = TWITTER_TWEET_IDS[index];
            const slot = twitterSlidesRef.current[index];
            const createTweet = twttr?.widgets?.createTweet;

            if (!tweetId || !slot || !createTweet || slot.dataset.rendered === "1") return;

            try {
                slot.innerHTML = "";
                const tweetElement = await createTweet(tweetId, slot, {
                    align: "center",
                    theme: "dark",
                    dnt: true,
                    conversation: "none",
                    width: Math.max(250, slot.clientWidth),
                    cards: "hidden",
                });
                if (tweetElement) {
                    tweetElement.style.width = "100%";
                    tweetElement.style.maxWidth = "100%";
                    fitTweetIntoSquare(slot, tweetElement);
                    window.setTimeout(() => fitTweetIntoSquare(slot, tweetElement), 200);
                    window.setTimeout(() => fitTweetIntoSquare(slot, tweetElement), 700);
                }
                slot.dataset.rendered = "1";
            } catch {
                if (retry < 3) {
                    window.setTimeout(() => {
                        void attemptRender(retry + 1);
                    }, 900);
                }
            }
        };

        await attemptRender(0);
    }, [fitTweetIntoSquare]);

    const processInstagramEmbeds = useCallback(() => {
        const attemptProcess = (retry: number) => {
            const instgrm = (window as SocialWindow).instgrm;
            if (!instgrm?.Embeds?.process) {
                if (retry < 6) {
                    window.setTimeout(() => attemptProcess(retry + 1), 450);
                }
                return;
            }

            instgrm.Embeds.process();
        };

        attemptProcess(0);
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const watcher = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setNear(true);
            watcher.disconnect();
        }, { rootMargin: "800px 0px" });
        watcher.observe(section);

        // Instagram inserts its frames without a title, which screen readers need.
        const titles = new MutationObserver(() => {
            section.querySelectorAll<HTMLIFrameElement>("iframe:not([title])").forEach((frame) => { frame.title = "Instagram"; });
        });
        titles.observe(section, { childList: true, subtree: true });

        return () => {
            watcher.disconnect();
            titles.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!near) return;
        let tries = 0;
        const maxTries = 8;

        const timer = window.setInterval(() => {
            tries += 1;
            void renderTwitterTweet(twIdx);

            const rendered = !!twitterSlidesRef.current[twIdx]?.dataset.rendered;
            if (rendered || tries >= maxTries) {
                window.clearInterval(timer);
            }
        }, 1000);

        void renderTwitterTweet(twIdx);

        return () => window.clearInterval(timer);
    }, [near, renderTwitterTweet, twIdx]);

    useEffect(() => {
        if (near) processInstagramEmbeds();
    }, [igIdx, near, processInstagramEmbeds]);

    useEffect(() => {
        const onResize = () => {
            twitterSlidesRef.current.forEach((slot) => {
                if (!slot) return;
                const tweet = slot.querySelector(".twitter-tweet") as HTMLElement | null;
                if (!tweet) return;
                fitTweetIntoSquare(slot, tweet);
            });
        };

        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [fitTweetIntoSquare]);

    const goTwitter = (i: number) => setTwIdx((i + twitterTotal) % twitterTotal);
    const goInstagram = (i: number) => setIgIdx((i + instagramTotal) % instagramTotal);

    return (
        <section className="manga-section" ref={sectionRef}>
            <div className="container manga-page">
                <div className="manga-panel manga-title">
                    <h2 className="heading-poster">{t("title")}</h2>
                    <p>{t("sub")}</p>
                </div>

                <NetworkPanel
                    name="Twitter"
                    icon={<Twitter size={22} aria-hidden="true" />}
                    href={`https://x.com/${TWITTER_HANDLE}`}
                    index={twIdx}
                    total={twitterTotal}
                    onGo={goTwitter}
                >
                    {TWITTER_TWEET_IDS.map((tweetId, i) => (
                        <div key={tweetId} className={`manga-slide${i === twIdx ? " is-active" : ""}`}>
                            <div className="manga-tweet" ref={(el) => { twitterSlidesRef.current[i] = el; }} />
                        </div>
                    ))}
                </NetworkPanel>

                <NetworkPanel
                    name="Instagram"
                    icon={<Instagram size={22} aria-hidden="true" />}
                    href={`https://instagram.com/${INSTAGRAM_HANDLE}`}
                    index={igIdx}
                    total={instagramTotal}
                    onGo={goInstagram}
                >
                    {INSTAGRAM_POSTS.map((url, i) => (
                        <div key={url} className={`manga-slide${i === igIdx ? " is-active" : ""}`}>
                            <blockquote
                                className="instagram-media"
                                data-instgrm-permalink={url}
                                data-instgrm-version="14"
                                style={{ margin: 0, width: "100%" }}
                            />
                        </div>
                    ))}
                </NetworkPanel>
            </div>

            {near && (
                <>
                    <Script
                        src="https://platform.twitter.com/widgets.js"
                        strategy="afterInteractive"
                        onLoad={() => void renderTwitterTweet(twIdx)}
                    />
                    <Script src="https://www.instagram.com/embed.js" strategy="afterInteractive" onLoad={processInstagramEmbeds} />
                </>
            )}
        </section>
    );
}
