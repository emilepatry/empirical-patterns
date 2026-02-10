"use client";

import { useState, useMemo, useCallback } from "react";
import {
  FileQuestion,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { FacetFilterPanel } from "@/components/catalog/facet-filter-panel";
import { ExampleCard } from "@/components/catalog/example-card";
import { ExampleDetail } from "@/components/catalog/example-detail";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type {
  Example,
  Flow,
  FlowCategory,
  Pattern,
  Property,
  FacetCategory,
  FacetValue,
  ExpectationTag,
  Regulation,
} from "@/lib/types";
import { FACET_TO_EXAMPLE_FIELD } from "@/lib/types";
import type { TaxonomyFilterType } from "./browse-taxonomy-header";

// ---------------------------------------------------------------------------
// Active filter chip type
// ---------------------------------------------------------------------------

export interface ActiveFilter {
  type: TaxonomyFilterType;
  id: string;
  label: string;
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface ExampleBrowserProps {
  examples: Example[];
  flows: Flow[];
  flowGroups: Array<{ category: FlowCategory; flows: Flow[] }>;
  patterns: Pattern[];
  properties: Property[];
  facetCategories: FacetCategory[];
  regulations: Regulation[];
  resolveFacetValue: (id: string) => FacetValue | undefined;
  resolveExpectation: (id: string) => ExpectationTag | undefined;
  resolveRegulation: (id: string) => Regulation | undefined;
  resolveFlow: (id: string) => Flow | undefined;
  /** Active taxonomy filters (controlled by parent) */
  activeFilters: ActiveFilter[];
  /** Callback to remove a filter chip */
  onFilterRemove: (type: TaxonomyFilterType, id: string) => void;
  /** Pre-lock a flow (e.g. on /flows/:slug) */
  lockedFlowId?: string;
  /** Pre-lock a regulation (e.g. on /regulations/:id/browse) */
  lockedRegulationId?: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function ExampleBrowser({
  examples,
  flows,
  flowGroups,
  patterns,
  properties,
  facetCategories,
  regulations,
  resolveFacetValue,
  resolveExpectation,
  resolveRegulation,
  resolveFlow,
  activeFilters,
  onFilterRemove,
  lockedFlowId,
  lockedRegulationId,
}: ExampleBrowserProps) {
  const [facetFilters, setFacetFilters] = useState<Record<string, string[]>>(
    () => {
      const initial: Record<string, string[]> = {};
      for (const cat of facetCategories) {
        const defaults = cat.values
          .filter((v) => v.defaultSelected)
          .map((v) => v.id);
        initial[cat.id] = defaults;
      }
      return initial;
    }
  );
  const [showFilters, setShowFilters] = useState(false);
  const [selectedExample, setSelectedExample] = useState<Example | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // Derive active flow/pattern/property/regulation filters from chips
  const activeFlowIds = useMemo(
    () =>
      activeFilters
        .filter((f) => f.type === "flow")
        .map((f) => f.id)
        .concat(lockedFlowId ? [lockedFlowId] : []),
    [activeFilters, lockedFlowId]
  );

  const activePatternIds = useMemo(
    () => activeFilters.filter((f) => f.type === "pattern").map((f) => f.id),
    [activeFilters]
  );

  const activePropertyIds = useMemo(
    () => activeFilters.filter((f) => f.type === "property").map((f) => f.id),
    [activeFilters]
  );

  const activeRegulationIds = useMemo(
    () =>
      activeFilters
        .filter((f) => f.type === "regulation")
        .map((f) => f.id)
        .concat(lockedRegulationId ? [lockedRegulationId] : []),
    [activeFilters, lockedRegulationId]
  );

  // Filter examples based on all active filters
  const filteredExamples = useMemo(() => {
    let result = examples;

    // Flow filter
    if (activeFlowIds.length > 0) {
      result = result.filter((ex) => activeFlowIds.includes(ex.primaryFlowId));
    }

    // Regulation filter
    if (activeRegulationIds.length > 0) {
      result = result.filter((ex) =>
        activeRegulationIds.some((rid) => ex.regulationIds.includes(rid))
      );
    }

    // Pattern filter
    if (activePatternIds.length > 0) {
      result = result.filter((ex) =>
        activePatternIds.some((pid) => ex.patternIds.includes(pid))
      );
    }

    // Property filter
    if (activePropertyIds.length > 0) {
      result = result.filter((ex) =>
        activePropertyIds.some((pid) => ex.propertyIds.includes(pid))
      );
    }

    // Facet filters
    const activeFacets = Object.entries(facetFilters).filter(
      ([, values]) => values.length > 0
    );
    if (activeFacets.length > 0) {
      result = result.filter((ex) =>
        activeFacets.every(([facetKey, selectedValues]) => {
          const fieldName = FACET_TO_EXAMPLE_FIELD[facetKey];
          if (!fieldName) return true;
          const exampleValues = ex[fieldName];
          if (!Array.isArray(exampleValues)) return true;
          return selectedValues.some((v) =>
            (exampleValues as string[]).includes(v)
          );
        })
      );
    }

    return result;
  }, [
    examples,
    activeFlowIds,
    activeRegulationIds,
    activePatternIds,
    activePropertyIds,
    facetFilters,
  ]);

  const handleExampleClick = useCallback((example: Example) => {
    setSelectedExample(example);
    setDetailOpen(true);
  }, []);

  const facetFilterCount = Object.values(facetFilters).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  return (
    <div className="space-y-4">
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Active filter chips */}
        {activeFilters.map((filter) => (
          <Badge
            key={`${filter.type}-${filter.id}`}
            variant="secondary"
            className="flex items-center gap-1 py-1 pl-2.5 pr-1.5 text-xs"
          >
            <span className="text-[10px] uppercase text-muted-foreground">
              {filter.type}
            </span>
            <span className="font-medium">{filter.label}</span>
            <button
              className="ml-0.5 rounded-full p-0.5 transition-colors hover:bg-muted-foreground/20"
              onClick={() => onFilterRemove(filter.type, filter.id)}
              aria-label={`Remove ${filter.label} filter`}
            >
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}

        {/* Locked indicators */}
        {lockedFlowId && (
          <Badge variant="outline" className="text-xs">
            Flow: {resolveFlow(lockedFlowId)?.name || lockedFlowId}
          </Badge>
        )}
        {lockedRegulationId && (
          <Badge variant="outline" className="text-xs">
            {resolveRegulation(lockedRegulationId)?.shortName || lockedRegulationId}
          </Badge>
        )}

        {/* Facet filter toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "shrink-0",
            facetFilterCount > 0 && "border-primary/50"
          )}
        >
          <SlidersHorizontal className="mr-1.5 h-4 w-4" />
          Filters
          {facetFilterCount > 0 && (
            <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
              {facetFilterCount}
            </span>
          )}
        </Button>

        {/* Results count (right-aligned) */}
        <span className="ml-auto text-sm text-muted-foreground">
          Showing {filteredExamples.length} of {examples.length} example
          {examples.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Facet filter panel (collapsible) */}
      {showFilters && (
        <div className="rounded-lg border p-4">
          <FacetFilterPanel
            facetCategories={facetCategories}
            filters={facetFilters}
            onChange={setFacetFilters}
          />
        </div>
      )}

      {/* Results grid */}
      {filteredExamples.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <FileQuestion
              className="h-8 w-8 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold">No examples found</h3>
            <p className="max-w-sm text-sm text-muted-foreground">
              No examples match your current filters. Try removing a filter or
              choosing a different flow.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredExamples.map((ex) => (
            <ExampleCard
              key={ex.id}
              example={ex}
              flow={resolveFlow(ex.primaryFlowId)}
              patterns={patterns}
              onClick={() => handleExampleClick(ex)}
            />
          ))}
        </div>
      )}

      {/* Detail sheet */}
      <ExampleDetail
        example={selectedExample}
        open={detailOpen}
        onOpenChange={setDetailOpen}
        flow={
          selectedExample
            ? resolveFlow(selectedExample.primaryFlowId)
            : undefined
        }
        patterns={patterns}
        properties={properties}
        facetCategories={facetCategories}
        resolveFacetValue={resolveFacetValue}
        resolveExpectation={resolveExpectation}
        resolveRegulation={resolveRegulation}
      />
    </div>
  );
}
