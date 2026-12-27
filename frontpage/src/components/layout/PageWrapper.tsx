import { getTranslations } from "next-intl/server";
import FloatingActions from "@/components/layout/FloatingActions";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/layout/JsonLd";
import Navbar from "@/components/layout/Navbar";
import NextStep from "@/components/layout/NextStep";
import { localizePath } from "@/lib/locale-paths";
import { NAV_KEY, PAGES, type PageId } from "@/lib/pages";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

interface PageWrapperProps {
    children: React.ReactNode;
    locale: string;
    /** Set on inner pages: adds the breadcrumb for search engines and the closing "next step" section. */
    page?: PageId;
}

export default async function PageWrapper({ children, locale, page }: PageWrapperProps) {
    const t = await getTranslations({ locale, namespace: "nav" });
    const home = `${SITE_URL}${localizePath(locale, "/").replace(/\/$/, "")}`;

    return (
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100dvh" }}>
            <a className="skip-link" href="#content">{t("skip")}</a>
            <Navbar locale={locale} />
            <main id="content" tabIndex={-1} style={{ flex: 1 }}>
                {page && (
                    <JsonLd
                        data={{
                            "@context": "https://schema.org",
                            "@type": "BreadcrumbList",
                            itemListElement: [
                                { "@type": "ListItem", position: 1, name: SITE_NAME, item: home },
                                { "@type": "ListItem", position: 2, name: t(NAV_KEY[page]), item: home + PAGES[page] },
                            ],
                        }}
                    />
                )}
                {children}
                {page && <NextStep from={page} />}
            </main>
            <Footer locale={locale} />
            <FloatingActions downloadHref={page === "download" ? "#download-all" : localizePath(locale, PAGES.download)} />
        </div>
    );
}
