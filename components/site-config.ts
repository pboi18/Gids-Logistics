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
