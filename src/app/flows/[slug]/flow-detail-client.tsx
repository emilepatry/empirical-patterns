"use client";

import { ExampleBrowser } from "@/components/catalog/example-browser";
import {
  getFacetValue,
  getExpectationTag,
  getRegulation,
  getFlow,
} from "@/lib/data";
import type {
  Example,
  Flow,
  FlowCategory,
  Pattern,
  Property,
  FacetCategory,
  Regulation,
} from "@/lib/types";

interface FlowDetailClientProps {
  examples: Example[];
  allExamples: Example[];
  flows: Flow[];
  flowGroups: Array<{ category: FlowCategory; flows: Flow[] }>;
  patterns: Pattern[];
  properties: Property[];
  facetCategories: FacetCategory[];
  regulations: Regulation[];
  lockedFlowId: string;
}

export function FlowDetailClient({
  examples,
  flows,
  flowGroups,
  patterns,
  properties,
  facetCategories,
  regulations,
  lockedFlowId,
}: FlowDetailClientProps) {
  return (
    <ExampleBrowser
      examples={examples}
      flows={flows}
      flowGroups={flowGroups}
      patterns={patterns}
      properties={properties}
      facetCategories={facetCategories}
      regulations={regulations}
      resolveFacetValue={getFacetValue}
      resolveExpectation={getExpectationTag}
      resolveRegulation={getRegulation}
      resolveFlow={getFlow}
      activeFilters={[]}
      onFilterRemove={() => {}}
      lockedFlowId={lockedFlowId}
    />
  );
}
