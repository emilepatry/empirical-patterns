import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import {
  getRegulations,
  getRegulation,
  getExpectationTagsByRegulation,
} from "@/lib/data";
import { ExpectationsSearchClient } from "./expectations-search-client";

interface RegExpectationsPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getRegulations().map((reg) => ({
    id: reg.id.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: RegExpectationsPageProps): Promise<Metadata> {
  const { id } = await params;
  const reg = getRegulation(id.toUpperCase());
  if (!reg) return { title: "Regulation not found" };
  return {
    title: `${reg.shortName} Expectations — Empirical Patterns`,
    description: `Browse ${reg.shortName} expectation tags derived from regulatory articles.`,
  };
}

export default async function RegulationExpectationsPage({
  params,
}: RegExpectationsPageProps) {
  const { id } = await params;
  const reg = getRegulation(id.toUpperCase());
  if (!reg) notFound();

  const expectations = getExpectationTagsByRegulation(reg.id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link
          href="/regulations"
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Regulations
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/regulations/${id}`}
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          {reg.shortName}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">Expectations</span>
      </nav>

      <PageHeader
        title={`${reg.shortName} expectations dictionary`}
        description={`${expectations.length} expectation tags derived from ${reg.name} articles. Each expectation maps to patterns and properties that address it.`}
      />

      <ExpectationsSearchClient
        expectations={expectations}
        regulationId={id}
      />
    </main>
  );
}
