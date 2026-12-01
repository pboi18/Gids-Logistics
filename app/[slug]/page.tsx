import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageTitles } from "@/components/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(pageTitles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const title = pageTitles[slug];

  if (!title) return {};
  return { title };
}

export default async function PlaceholderPage({ params }: PageProps) {
  const { slug } = await params;
  const title = pageTitles[slug];

  if (!title) notFound();

  return (
    <section className="page-placeholder" aria-labelledby="page-title">
      <h1 id="page-title">{title}</h1>
      <h2>{title} page coming soon</h2>
    </section>
  );
}
