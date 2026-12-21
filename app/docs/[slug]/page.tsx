import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { DocArticle } from "@/components/DocArticle";
import { getDocBySlug, getDocSlugs } from "@/lib/docs";

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/docs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return { title: "Document Not Found" };
  }

  return {
    title: doc.title,
    description: `OffPoint Phase 01 specification — ${doc.filename}`,
  };
}

export default async function DocSlugPage({
  params,
}: PageProps<"/docs/[slug]">) {
  const { slug } = await params;

  if (slug.toLowerCase() === "readme") {
    redirect("/docs");
  }

  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  return <DocArticle doc={doc} />;
}
