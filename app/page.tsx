import type { Metadata } from "next";

import { LandingPage } from "@/components/landing-page";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  verification: {
    google: "ffoMbVpcFyACusoCv_NSSeAeRcZBgvhVb0EzUAd6LU8",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: absoluteUrl("/favicon.ico"),
        width: 256,
        height: 256,
        alt: `${siteConfig.name} icon`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [absoluteUrl("/favicon.ico")],
  },
};

export default function Home() {
  return <LandingPage />;
}
