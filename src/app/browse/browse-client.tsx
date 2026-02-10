"use client";

import { useState, useCallback } from "react";
import { ExampleBrowser } from "@/components/catalog/example-browser";
import type { ActiveFilter } from "@/components/catalog/example-browser";
import { BrowseTaxonomyHeader } from "@/components/catalog/browse-taxonomy-header";
import type { TaxonomyFilterType } from "@/components/catalog/browse-taxonomy-header";
import { PatternGrid } from "@/components/catalog/pattern-grid";
import { PatternDetail } from "@/components/catalog/pattern-detail";
import { SearchBar } from "@/components/catalog/search-bar";
import { Separator } from "@/components/ui/separator";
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

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface BrowsePageClientProps {
  examples: Example[];
  flows: Flow[];
  flowGroups: Array<{ category: FlowCategory; flows: Flow[] }>;
  patterns: Pattern[];
  properties: Property[];
  facetCategories: FacetCategory[];
  regulations: Regulation[];
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function BrowsePageClient({
  examples,
  flows,
  flowGroups,
  patterns,
  properties,
  facetCategories,
  regulations,
}: BrowsePageClientProps) {
  // ── Taxonomy filter state ──
  const [activeFilters, setActiveFilters] = useState<ActiveFilter[]>([]);

  // ── Pattern detail sheet state ──
  const [patternSearch, setPatternSearch] = useState("");
  const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);
  const [patternDetailOpen, setPatternDetailOpen] = useState(false);

  // Taxonomy header visible only when no taxonomy filters are active
  const hasTaxonomyFilters = activeFilters.length > 0;

  // ── Resolve label for a filter ──
  const resolveLabel = useCallback(
    (type: TaxonomyFilterType, id: string): string => {
      switch (type) {
        case "flow":
          return getFlow(id)?.name || id;
        case "pattern":
          return patterns.find((p) => p.id === id)?.name || id;
        case "property":
          return properties.find((p) => p.id === id)?.name || id;
        case "regulation":
          return getRegulation(id)?.shortName || id;
        default:
          return id;
      }
    },
    [patterns, properties]
  );

  // ── Filter handlers ──
  const handleFilterApply = useCallback(
    (type: TaxonomyFilterType, id: string) => {
      setActiveFilters((prev) => {
        if (prev.some((f) => f.type === type && f.id === id)) return prev;
        return [...prev, { type, id, label: resolveLabel(type, id) }];
      });
    },
    [resolveLabel]
  );

  const handleFilterRemove = useCallback(
    (type: TaxonomyFilterType, id: string) => {
      setActiveFilters((prev) =>
        prev.filter((f) => !(f.type === type && f.id === id))
      );
    },
    []
  );

  // ── Pattern handlers ──
  const handlePatternClick = useCallback((pattern: Pattern) => {
    setSelectedPattern(pattern);
    setPatternDetailOpen(true);
  }, []);

  const filteredPatterns = patternSearch
    ? patterns.filter(
        (p) =>
          p.name.toLowerCase().includes(patternSearch.toLowerCase()) ||
          p.definition.toLowerCase().includes(patternSearch.toLowerCase())
      )
    : patterns;

  return (
    <div className="space-y-8">
      {/* ── Taxonomy header (visible when no taxonomy filters active) ── */}
      {!hasTaxonomyFilters && (
        <BrowseTaxonomyHeader
          flows={flows}
          regulations={regulations}
          onFilterApply={handleFilterApply}
        />
      )}

      {/* ── Example browser with filter bar + grid ── */}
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
        activeFilters={activeFilters}
        onFilterRemove={handleFilterRemove}
      />

      <Separator />

      {/* ── Pattern categories (secondary discovery) ── */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Pattern categories
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore pattern categories to understand common privacy UI
            approaches.
          </p>
        </div>
        <SearchBar value={patternSearch} onChange={setPatternSearch} />
        <p className="text-sm text-muted-foreground">
          Showing {filteredPatterns.length} of {patterns.length} pattern
          {patterns.length !== 1 ? "s" : ""}
        </p>
        <PatternGrid
          patterns={filteredPatterns}
          onPatternClick={handlePatternClick}
        />
      </section>

      {/* Pattern detail sheet */}
      <PatternDetail
        pattern={selectedPattern}
        open={patternDetailOpen}
        onOpenChange={setPatternDetailOpen}
      />
    </div>
  );
}
