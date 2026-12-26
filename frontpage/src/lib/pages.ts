/** The inner pages, in the order a new visitor is guided through them. */
export const PAGES = {
  about: "/about",
  howto: "/how-to-use",
  download: "/download",
  contact: "/contact",
} as const;

export type PageId = keyof typeof PAGES;

export const PAGE_IDS = Object.keys(PAGES) as PageId[];

/** Label of each page in the `nav` messages. */
export const NAV_KEY = {
  about: "about",
  howto: "howToUse",
  download: "download",
  contact: "contact",
} as const satisfies Record<PageId, string>;
