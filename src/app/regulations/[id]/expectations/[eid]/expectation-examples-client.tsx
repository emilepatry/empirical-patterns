"use client";

import { useState, useCallback } from "react";
import { ExampleCard } from "@/components/catalog/example-card";
import { ExampleDetail } from "@/components/catalog/example-detail";
import {
  getPatterns,
  getProperties,
  getFacetCategories,
  getFacetValue,
  getExpectationTag,
  getRegulation,
  getFlow,
} from "@/lib/data";
import type { Example } from "@/lib/types";

interface ExpectationExamplesClientProps {
  examples: Example[];
}

export function ExpectationExamplesClient({
  examples,
}: ExpectationExamplesClientProps) {
  const [selectedExample, setSelectedExample] = useState<Example | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const patterns = getPatterns();
  const properties = getProperties();
  const facetCategories = getFacetCategories();

  const handleClick = useCallback((example: Example) => {
    setSelectedExample(example);
    setDetailOpen(true);
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {examples.map((ex) => (
          <ExampleCard
            key={ex.id}
            example={ex}
            flow={getFlow(ex.primaryFlowId)}
            patterns={patterns}
            onClick={() => handleClick(ex)}
          />
        ))}
      </div>
      <ExampleDetail
        example={selectedExample}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        flow={
          selectedExample
            ? getFlow(selectedExample.primaryFlowId)
            : undefined
        }
        patterns={patterns}
        properties={properties}
        facetCategories={facetCategories}
        resolveFacetValue={getFacetValue}
        resolveExpectation={getExpectationTag}
        resolveRegulation={getRegulation}
      />
    </>
  );
}
