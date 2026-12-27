import { useTranslations } from "next-intl";
import JsonLd from "@/components/layout/JsonLd";
import AskMascot from "@/components/sections/AskMascot";
import Features from "@/components/sections/Features";
import Hero from "@/components/sections/Hero";
import HomeInside from "@/components/sections/HomeInside";
import HomeStart from "@/components/sections/HomeStart";
import Screenshots from "@/components/sections/Screenshots";
import SocialFeed from "@/components/sections/SocialFeed";
import Stats from "@/components/sections/Stats";
import { getLatestXPosts, X_HANDLE } from "@/lib/social/x";

async function LatestPosts() {
    return <SocialFeed xHandle={X_HANDLE} xPosts={await getLatestXPosts()} />;
}

/**
 * The home page answers a new visitor's questions in order: what is it, what does it do, what does it look like,
 * is it easy, what does it cost, who is behind it, is it alive, what about my case.
 * The sections after the screenshots each open one of the inner pages.
 */
export default function HomeContent({ locale }: { locale: string }) {
    const t = useTranslations("ask");
    const questions = Object.values(t.raw("items") as Record<string, { q: string; a: string }>);

    return (
        <>
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: questions.map(({ q, a }) => ({
                        "@type": "Question",
                        name: q,
                        acceptedAnswer: { "@type": "Answer", text: a },
                    })),
                }}
            />
            <Hero locale={locale} />
            <Features />
            <Screenshots />
            <HomeStart />
            <Stats />
            <HomeInside />
            <LatestPosts />
            <AskMascot />
        </>
    );
}
