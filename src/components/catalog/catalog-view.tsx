"use client";

import { useState, useMemo, useCallback } from "react";
import { SearchBar } from "@/components/catalog/search-bar";
import { PatternGrid } from "@/components/catalog/pattern-grid";
import { PatternDetail } from "@/components/catalog/pattern-detail";
import type { Pattern, Flow, FlowCategory } from "@/lib/types";

interface CatalogViewProps {
  patterns: Pattern[];
  flowGroups: Array<{ category: FlowCategory; flows: Flow[] }>;
}

export function CatalogView({ patterns, flowGroups }: CatalogViewProps) {
  const [search, setSearch] = useState("");
  const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const filteredPatterns = useMemo(() => {
    if (!search) return patterns;
    const query = search.toLowerCase();
    return patterns.filter(
      (pattern) =>
        pattern.name.toLowerCase().includes(query) ||
        pattern.definition.toLowerCase().includes(query) ||
        pattern.slug.toLowerCase().includes(query)
    );
  }, [patterns, search]);

  const handlePatternClick = useCallback((pattern: Pattern) => {
    setSelectedPattern(pattern);
    setDetailOpen(true);
  }, []);

  return (
    <div className="space-y-8">
      {/* Flows overview */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">UI Flows</h2>
        <p className="text-sm text-muted-foreground">
          {flowGroups.reduce((sum, g) => sum + g.flows.length, 0)} flows across{" "}
          {flowGroups.length} categories
        </p>
        <div className="space-y-6">
          {flowGroups.map(({ category, flows }) => (
            <div key={category.id} className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground">
                {category.name}
              </h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {flows.map((flow) => (
                  <div
                    key={flow.id}
                    className="rounded-lg border p-3 text-sm transition-colors hover:bg-accent"
                  >
                    <div className="font-medium">{flow.name}</div>
                    <div className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {flow.definition}
                    </div>
                    {flow.recommendedPatterns.length > 0 && (
                      <div className="mt-2 text-xs text-muted-foreground">
                        {flow.recommendedPatterns.length} recommended pattern
                        {flow.recommendedPatterns.length !== 1 ? "s" : ""}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Patterns section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          Privacy Pattern Categories
        </h2>
        <SearchBar value={search} onChange={setSearch} />

        <p className="text-sm text-muted-foreground">
          Showing {filteredPatterns.length} of {patterns.length} pattern
          {patterns.length !== 1 ? "s" : ""}
        </p>

        <PatternGrid
          patterns={filteredPatterns}
          onPatternClick={handlePatternClick}
        />
      </section>

      <PatternDetail
        pattern={selectedPattern}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </div>
  );
}
