import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AboutPageContent,
  CoveragePageContent,
  HowItWorksPageContent,
  ServicesPageContent,
} from "@/components/information-pages";
import { ContactPageContent } from "@/components/contact-page";
import { isEnquiryType } from "@/components/enquiry-form-shared";
import { pageTitles } from "@/components/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const pageMetadata: Record<string, Metadata> = {
  about: {
    title: "About",
    description:
      "About GIDS Logistics, a Nigerian courier and delivery service company with direct operations in Calabar and Uyo.",
  },
  services: {
    title: "Services",
    description:
      "Courier and delivery services in Calabar and Uyo for individuals, online vendors and businesses.",
  },
  coverage: {
    title: "Coverage",
    description:
      "Direct pickup and doorstep delivery coverage in Calabar and Uyo, with selected destinations handled through third-party arrangements.",
  },
  "how-it-works": {
    title: "How It Works",
    description:
      "How to request courier pickup and delivery in Calabar and Uyo, with availability and fees confirmed before booking.",
  },
  contact: {
    title: "Contact",
    description:
      "Contact GIDS Logistics about courier and delivery requests in Calabar and Uyo.",
  },
};

export function generateStaticParams() {
  return Object.keys(pageTitles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const title = pageTitles[slug];

  if (!title) return {};
  return pageMetadata[slug] ?? { title };
}

export default async function SitePage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const title = pageTitles[slug];

  if (!title) notFound();

  if (slug === "contact") {
    const query = await searchParams;
    const requestedType = Array.isArray(query.type) ? query.type[0] : query.type;
    const initialType = isEnquiryType(requestedType) ? requestedType : "delivery";
    return <ContactPageContent key={initialType} initialType={initialType} />;
  }

  if (slug === "about") return <AboutPageContent />;
  if (slug === "services") return <ServicesPageContent />;
  if (slug === "coverage") return <CoveragePageContent />;
  if (slug === "how-it-works") return <HowItWorksPageContent />;

  return (
    <section className="page-placeholder" aria-labelledby="page-title">
      <h1 id="page-title">{title}</h1>
      <h2>{title} page coming soon</h2>
    </section>
  );
}
