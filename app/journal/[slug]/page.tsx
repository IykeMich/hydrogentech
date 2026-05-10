import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EssayLayout } from "../../_components/journal/essay-layout";
import { ArticleLD, BreadcrumbLD } from "../../_components/seo/json-ld";
import {
  getAllEssaySlugs,
  getEssay,
  getEssayNeighbours,
} from "@/lib/journal-data";
import { essayContent } from "@/lib/journal-content";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllEssaySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssay(slug);
  if (!essay) return { title: "Journal — Hydrogen Technologies" };
  const path = `/journal/${slug}`;
  return {
    title: `${essay.title} — Hydrogen Technologies`,
    description: essay.summary,
    alternates: { canonical: path },
    openGraph: {
      title: `${essay.title} — Hydrogen Technologies`,
      description: essay.summary,
      url: path,
      type: "article",
      publishedTime: new Date(essay.date).toISOString(),
      authors: [essay.author],
      tags: essay.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: `${essay.title} — Hydrogen Technologies`,
      description: essay.summary,
    },
  };
}

export default async function EssayPage({ params }: Params) {
  const { slug } = await params;
  const essay = getEssay(slug);
  const Content = essayContent[slug];
  if (!essay || !Content) notFound();

  const { prev, next } = getEssayNeighbours(slug);
  const path = `/journal/${slug}`;

  return (
    <>
      <ArticleLD
        headline={essay.title}
        description={essay.summary}
        path={path}
        publishedYear={essay.date}
      />
      <BreadcrumbLD
        items={[
          { name: "Home", path: "/" },
          { name: "Journal", path: "/journal" },
          { name: essay.title, path },
        ]}
      />
      <EssayLayout meta={essay} prev={prev} next={next}>
        <Content />
      </EssayLayout>
    </>
  );
}

export const dynamicParams = false;
