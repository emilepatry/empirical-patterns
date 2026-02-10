"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Pattern } from "@/lib/types";

interface PatternCardProps {
  pattern: Pattern;
  onClick: () => void;
}

export function PatternCard({ pattern, onClick }: PatternCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${pattern.name}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <CardContent className="space-y-3 p-4">
        {/* Pattern name */}
        <h3 className="text-base font-semibold leading-snug tracking-tight group-hover:text-primary">
          {pattern.name}
        </h3>

        {/* Definition — truncated to 2 lines */}
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {pattern.definition}
        </p>

        {/* Use cases as badges */}
        {pattern.useCases.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {pattern.useCases.slice(0, 3).map((useCase) => (
              <Badge
                key={useCase}
                variant="secondary"
                className="px-1.5 py-0 text-[11px]"
              >
                {useCase}
              </Badge>
            ))}
            {pattern.useCases.length > 3 && (
              <Badge
                variant="secondary"
                className="px-1.5 py-0 text-[11px]"
              >
                +{pattern.useCases.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Typical property count + evidence count */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>
            {pattern.typicalProperties.length} propert
            {pattern.typicalProperties.length !== 1 ? "ies" : "y"}
          </span>
          <span>
            {pattern.evidenceIds.length} evidence source
            {pattern.evidenceIds.length !== 1 ? "s" : ""}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
