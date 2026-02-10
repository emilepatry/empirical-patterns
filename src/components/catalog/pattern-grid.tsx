"use client";

import { FileQuestion } from "lucide-react";
import { PatternCard } from "@/components/catalog/pattern-card";
import type { Pattern } from "@/lib/types";

interface PatternGridProps {
  patterns: Pattern[];
  onPatternClick: (pattern: Pattern) => void;
}

export function PatternGrid({ patterns, onPatternClick }: PatternGridProps) {
  if (patterns.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <FileQuestion
            className="h-8 w-8 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold">
            No patterns found
          </h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Try adjusting your search terms or removing some filters to see more
            results.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {patterns.map((pattern) => (
        <PatternCard
          key={pattern.id}
          pattern={pattern}
          onClick={() => onPatternClick(pattern)}
        />
      ))}
    </div>
  );
}
