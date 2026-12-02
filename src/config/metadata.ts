import type { Metadata } from "next";

import { OG_IMAGE, SITE_URL } from "./site";

interface SocialMetadataOptions {
  title: string;
  description: string;
  /** Path of the page, starting with "/". */
  path: string;
}

/**
 * The Open Graph and Twitter card fields for one page. Next merges metadata shallowly,
 * so a page that sets its own openGraph replaces the layout's whole object, and a page
 * that sets none shares the layout's title and URL. Every page with its own title uses this.
 */
export function socialMetadata({
  title,
  description,
  path,
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: "Andreas Hofmann Portfolio",
      locale: "en_CH",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
