import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import {
  getExamples,
  getFlows,
  getFlowsGrouped,
  getPatterns,
  getProperties,
  getFacetCategories,
  getRegulations,
} from "@/lib/data";
import { BrowsePageClient } from "./browse-client";

export const metadata: Metadata = {
  title: "Browse — Empirical Patterns",
  description:
    "Browse privacy-focused UI design examples by flow, regulation, and context. Filter and explore real-world implementations.",
};

export default function BrowsePage() {
  const examples = getExamples();
  const flows = getFlows();
  const flowGroups = getFlowsGrouped();
  const patterns = getPatterns();
  const properties = getProperties();
  const facetCategories = getFacetCategories();
  const regulations = getRegulations();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Browse the library"
        description="Explore privacy-focused UI patterns and examples. Pick a flow, pattern, or regulation below to filter — or search for what you need."
      />

      <BrowsePageClient
        examples={examples}
        flows={flows}
        flowGroups={flowGroups}
        patterns={patterns}
        properties={properties}
        facetCategories={facetCategories}
        regulations={regulations}
      />
    </main>
  );
}
