import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { SITE_URL } from "@/lib/seo";

/** Every page in both languages, each entry naming its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...Object.values(PAGES)].flatMap((path) => {
    const languages = { pt: `${SITE_URL}${path}`, en: `${SITE_URL}/en${path}`, "x-default": `${SITE_URL}${path}` };
    return [languages.pt, languages.en].map((url) => ({ url, alternates: { languages } }));
  });
}
