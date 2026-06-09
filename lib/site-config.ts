const FALLBACK_SITE_URL = "http://localhost:3000";

function normalizeSiteUrl(value: string | undefined) {
  if (!value) {
    return FALLBACK_SITE_URL;
  }

  return value.endsWith("/") ? value.slice(0, -1) : value;
}

export const siteConfig = {
  name: "EVENS",
  shortName: "EVENS",
  title: "EVENS — Event Registration & Check-in Built for Addis Ababa",
  description:
    "Stop managing your events with Google Forms and Excel. EVENS is a registration, check-in, and attendee reporting tool built specifically for Ethiopian event organizers. Share your experience and help shape the product.",
  siteUrl: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "en_US",
  ctaUrl: "https://forms.gle/rejhmmaTaFdfFeYJ8",
  contactEmail: "mussiea2020@gmail.com",
  telegramHandle: "@mussieA",
};

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalizedPath, siteConfig.siteUrl).toString();
}
