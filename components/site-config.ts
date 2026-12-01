import type { Metadata } from "next";

export const SITE_ORIGIN = "https://www.gidslogistics.com";
export const HERO_IMAGE_PATH = "/images/gids-hero-banner.jpg";
export const HERO_IMAGE_ALT = "GIDS Logistics delivery rider with a motorcycle";
export const HOME_PAGE_TITLE = "Courier & Delivery in Calabar & Uyo | GIDS Logistics";
export const HOME_PAGE_DESCRIPTION =
  "Reliable pickup and delivery services for individuals, online vendors and businesses in Calabar and Uyo.";

export const NOT_FOUND_TITLE = "Page Not Found | GIDS Logistics";
export const NOT_FOUND_DESCRIPTION = "The page you are looking for could not be found.";

export function createNotFoundMetadata(): Metadata {
  const heroImageUrl = new URL(HERO_IMAGE_PATH, SITE_ORIGIN).toString();

  return {
    title: { absolute: NOT_FOUND_TITLE },
    description: NOT_FOUND_DESCRIPTION,
    robots: { index: false, follow: true },
    openGraph: {
      type: "website",
      siteName: "GIDS Logistics",
      title: NOT_FOUND_TITLE,
      description: NOT_FOUND_DESCRIPTION,
      images: [{ url: heroImageUrl, alt: HERO_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: NOT_FOUND_TITLE,
      description: NOT_FOUND_DESCRIPTION,
      images: [{ url: heroImageUrl, alt: HERO_IMAGE_ALT }],
    },
  };
}

export function createSeoMetadata(title: string, description: string, pathname: string): Metadata {
  const canonicalUrl = new URL(pathname, SITE_ORIGIN).toString();
  const heroImageUrl = new URL(HERO_IMAGE_PATH, SITE_ORIGIN).toString();

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      locale: "en_NG",
      siteName: "GIDS Logistics",
      title,
      description,
      url: canonicalUrl,
      images: [{ url: heroImageUrl, alt: HERO_IMAGE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: heroImageUrl, alt: HERO_IMAGE_ALT }],
    },
  };
}

export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Coverage", href: "/coverage" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Waybill", href: "/waybill" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNavigation = [
  ...primaryNavigation.slice(0, 5),
  { label: "Partner With Us", href: "/partner-with-us" },
  ...primaryNavigation.slice(5),
] as const;

export const directServiceCities = ["Calabar", "Uyo"] as const;
export const cashOnDeliveryCity = "Calabar" as const;
export const quoteLabel = "Request a Delivery Quote" as const;
export const contactPhone = "09035775815" as const;
export const whatsappPhone = "2349035775815" as const;

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100083353298443",
  },
  { label: "Instagram", href: "https://instagram.com/gidslogistics" },
] as const;

export const pageTitles: Record<string, string> = {
  about: "About",
  services: "Services",
  coverage: "Coverage",
  "how-it-works": "How It Works",
  "partner-with-us": "Partner With Us",
  waybill: "Waybill",
  faqs: "FAQs",
  contact: "Contact",
};
