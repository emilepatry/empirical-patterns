import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import {
  getRegulations,
  getRegulation,
  getExamplesByRegulation,
  getFlows,
  getFlowsGrouped,
  getPatterns,
  getProperties,
  getFacetCategories,
} from "@/lib/data";
import { RegulationBrowseClient } from "./regulation-browse-client";

interface RegBrowsePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getRegulations().map((reg) => ({
    id: reg.id.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: RegBrowsePageProps): Promise<Metadata> {
  const { id } = await params;
  const reg = getRegulation(id.toUpperCase());
  if (!reg) return { title: "Regulation not found" };
  return {
    title: `Browse ${reg.shortName} Examples — Empirical Patterns`,
    description: `Browse privacy UI examples filtered by ${reg.name}.`,
  };
}

export default async function RegulationBrowsePage({
  params,
}: RegBrowsePageProps) {
  const { id } = await params;
  const reg = getRegulation(id.toUpperCase());
  if (!reg) notFound();

  const examples = getExamplesByRegulation(reg.id);
  const flows = getFlows();
  const flowGroups = getFlowsGrouped();
  const patterns = getPatterns();
  const properties = getProperties();
  const facetCategories = getFacetCategories();
  const regulations = getRegulations();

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
        <span className="text-foreground">Browse</span>
      </nav>

      <PageHeader
        title={`Browse ${reg.shortName} examples`}
        description={`Explore privacy UI examples filtered by ${reg.name}. Narrow results by flow and context.`}
      />

      <RegulationBrowseClient
        examples={examples}
        flows={flows}
        flowGroups={flowGroups}
        patterns={patterns}
        properties={properties}
        facetCategories={facetCategories}
        regulations={regulations}
        lockedRegulationId={reg.id}
      />
    </main>
  );
}
