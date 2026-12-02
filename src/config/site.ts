// Identity and contact details that more than one page, route or component needs.

export const SITE_URL = "https://hofmannandreas.com";
export const CONTACT_EMAIL = "contact@hofmannandreas.com";
export const GITHUB_URL = "https://github.com/hofmann-andreas";
export const LINKEDIN_URL = "https://www.linkedin.com/in/hofmann-andreas";

export const SITE_TITLE = "Andreas Hofmann – Software Developer";
export const SITE_DESCRIPTION =
  "Software Developer based in Switzerland, specializing in Next.js, TypeScript, and modern web applications. Currently working on large-scale e-commerce platforms at Interdiscount.";
export const OG_IMAGE = `${SITE_URL}/next-assets/icons/og.png`;

/** A URL without its scheme and "www.", for showing as link text. */
export const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");
