"use client";

import { useState } from "react";
import { ChevronDown, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { FacetCategory } from "@/lib/types";

interface FacetFilterPanelProps {
  facetCategories: FacetCategory[];
  filters: Record<string, string[]>;
  onChange: (filters: Record<string, string[]>) => void;
}

export function FacetFilterPanel({
  facetCategories,
  filters,
  onChange,
}: FacetFilterPanelProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const activeCount = Object.values(filters).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  function toggleValue(categoryId: string, valueId: string) {
    const current = filters[categoryId] || [];
    const next = current.includes(valueId)
      ? current.filter((v) => v !== valueId)
      : [...current, valueId];
    onChange({ ...filters, [categoryId]: next });
  }

  function clearAll() {
    const cleared: Record<string, string[]> = {};
    for (const cat of facetCategories) {
      cleared[cat.id] = [];
    }
    onChange(cleared);
  }

  function clearCategory(categoryId: string) {
    onChange({ ...filters, [categoryId]: [] });
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Filters</p>
        {activeCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="h-auto px-2 py-1 text-xs text-muted-foreground"
            onClick={clearAll}
          >
            Clear all ({activeCount})
          </Button>
        )}
      </div>

      {/* Active filter badges */}
      {activeCount > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {facetCategories.map((cat) =>
            (filters[cat.id] || []).map((valueId) => {
              const value = cat.values.find((v) => v.id === valueId);
              return (
                <Badge
                  key={valueId}
                  variant="secondary"
                  className="gap-1 pr-1 text-xs"
                >
                  {value?.label || valueId}
                  <button
                    className="ml-0.5 rounded-full p-0.5 transition-colors hover:bg-muted-foreground/20"
                    onClick={() => toggleValue(cat.id, valueId)}
                    aria-label={`Remove ${value?.label || valueId} filter`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              );
            })
          )}
        </div>
      )}

      {/* Collapsible facet categories */}
      <div className="space-y-1">
        {facetCategories.map((cat) => {
          const isExpanded = expandedCategory === cat.id;
          const selectedCount = (filters[cat.id] || []).length;

          return (
            <div key={cat.id} className="rounded-lg border">
              <button
                className="flex w-full items-center justify-between px-3 py-2 text-sm transition-colors hover:bg-accent"
                onClick={() =>
                  setExpandedCategory(isExpanded ? null : cat.id)
                }
              >
                <span className="flex items-center gap-2 font-medium">
                  {cat.label}
                  {selectedCount > 0 && (
                    <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                      {selectedCount}
                    </span>
                  )}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted-foreground transition-transform",
                    isExpanded && "rotate-180"
                  )}
                />
              </button>
              {isExpanded && (
                <div className="border-t px-3 py-2">
                  {selectedCount > 0 && (
                    <button
                      className="mb-2 text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                      onClick={() => clearCategory(cat.id)}
                    >
                      Clear {cat.label.toLowerCase()}
                    </button>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {cat.values.map((value) => {
                      const isSelected = (filters[cat.id] || []).includes(
                        value.id
                      );
                      return (
                        <button
                          key={value.id}
                          className={cn(
                            "rounded-md border px-2.5 py-1 text-xs transition-colors",
                            isSelected
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-transparent bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                          )}
                          onClick={() => toggleValue(cat.id, value.id)}
                          title={value.definition || undefined}
                        >
                          {value.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
