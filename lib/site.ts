const SITE_URL_FALLBACK = "https://rawadabouibrahim.com";

export const SITE_NAME = "Rawad Abou Ibrahim" as const;
export const SITE_DESCRIPTION =
  "Full-stack engineer based in Beirut, Lebanon. Building thoughtful tools with React, Next.js, and pragmatic backend craft." as const;
export const SITE_LOCALE = "en_US" as const;
export const DEFAULT_OG_IMAGE_PATH = "/og.png" as const;

export const siteConfig = {
  name: SITE_NAME,
  title: "Rawad Abou Ibrahim — Software Engineer",
  description: SITE_DESCRIPTION,
  locale: SITE_LOCALE,
  ogImage: DEFAULT_OG_IMAGE_PATH,
} as const;

/** Canonical site origin without trailing slash. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL_FALLBACK;
  return raw.replace(/\/$/, "");
}

export function getOgImageUrl(): string {
  return `${getSiteUrl()}${siteConfig.ogImage}`;
}
