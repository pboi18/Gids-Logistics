import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AboutPageContent,
  CoveragePageContent,
  HowItWorksPageContent,
  ServicesPageContent,
  WaybillPageContent,
  PartnershipPageContent,
  FaqPageContent,
} from "@/components/information-pages";
import { ContactPageContent } from "@/components/contact-page";
import { isEnquiryType, sanitizeReferral } from "@/components/enquiry-form-shared";
import { createNotFoundMetadata, createSeoMetadata, pageTitles } from "@/components/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const pageMetadata: Record<string, { title: string; description: string }> = {
  about: {
    title: "About GIDS Logistics | Calabar & Uyo",
    description:
      "GIDS Logistics is a Nigerian courier and delivery service company serving individuals, online vendors and businesses in Calabar and Uyo.",
  },
  services: {
    title: "Courier Services in Calabar & Uyo | GIDS Logistics",
    description:
      "Reliable pickup and delivery for individuals, online vendors and businesses in Calabar and Uyo.",
  },
  coverage: {
    title: "Delivery Coverage in Calabar & Uyo | GIDS Logistics",
    description:
      "Direct pickup and doorstep delivery in Calabar and Uyo, with selected destinations handled through third-party arrangements.",
  },
  "how-it-works": {
    title: "How GIDS Delivery Works | Calabar & Uyo",
    description:
      "Request courier pickup and delivery in Calabar and Uyo, with availability and fees confirmed before booking.",
  },
  waybill: {
    title: "Waybill Delivery | GIDS Logistics",
    description:
      "Waybill delivery arrangements for selected destinations outside Calabar and Uyo through third-party transport.",
  },
  "partner-with-us": {
    title: "Partner With GIDS Logistics",
    description:
      "Delivery arrangements for online vendors and businesses in Calabar and Uyo.",
  },
  faqs: {
    title: "GIDS Logistics FAQs | Calabar & Uyo",
    description:
      "Answers about GIDS Logistics delivery services, coverage in Calabar and Uyo, and waybill arrangements.",
  },
  contact: {
    title: "Contact GIDS Logistics | Calabar & Uyo",
    description:
      "Contact GIDS Logistics about courier and delivery requests in Calabar and Uyo.",
  },
};

export function generateStaticParams() {
  return Object.keys(pageTitles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = pageMetadata[slug];

  if (!page) return createNotFoundMetadata();
  return createSeoMetadata(page.title, page.description, `/${slug}`);
}

export default async function SitePage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const title = pageTitles[slug];

  if (!title) notFound();

  if (slug === "contact") {
    const query = await searchParams;
    const requestedType = Array.isArray(query.type) ? query.type[0] : query.type;
    const initialType = isEnquiryType(requestedType) ? requestedType : "delivery";
    const requestedReferral = Array.isArray(query.ref) ? query.ref[0] : query.ref;
    const initialReferral =
      typeof requestedReferral === "string"
        ? sanitizeReferral(requestedReferral).slice(0, 100)
        : "";
    return (
      <ContactPageContent
        key={`${initialType}:${initialReferral}`}
        initialType={initialType}
        initialReferral={initialReferral}
      />
    );
  }

  if (slug === "about") return <AboutPageContent />;
  if (slug === "services") return <ServicesPageContent />;
  if (slug === "coverage") return <CoveragePageContent />;
  if (slug === "how-it-works") return <HowItWorksPageContent />;
  if (slug === "waybill") return <WaybillPageContent />;
  if (slug === "partner-with-us") return <PartnershipPageContent />;
  if (slug === "faqs") return <FaqPageContent />;

  return notFound();
}
