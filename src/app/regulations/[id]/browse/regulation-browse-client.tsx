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

interface RegulationBrowseClientProps {
  examples: Example[];
  flows: Flow[];
  flowGroups: Array<{ category: FlowCategory; flows: Flow[] }>;
  patterns: Pattern[];
  properties: Property[];
  facetCategories: FacetCategory[];
  regulations: Regulation[];
  lockedRegulationId: string;
}

export function RegulationBrowseClient({
  examples,
  flows,
  flowGroups,
  patterns,
  properties,
  facetCategories,
  regulations,
  lockedRegulationId,
}: RegulationBrowseClientProps) {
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
      lockedRegulationId={lockedRegulationId}
    />
  );
}
