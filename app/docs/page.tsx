import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocArticle } from "@/components/DocArticle";
import { getDocBySlug } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Phase 01 Specification",
  description:
    "OffPoint Phase 01 architecture and specification review overview.",
};

export default function DocsIndexPage() {
  const doc = getDocBySlug("readme");

  if (!doc) {
    notFound();
  }

  return <DocArticle doc={doc} />;
}
