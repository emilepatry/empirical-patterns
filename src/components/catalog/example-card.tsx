"use client";

import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExamplePlaceholder } from "@/components/catalog/example-placeholder";
import type { Example, Flow, Pattern } from "@/lib/types";

interface ExampleCardProps {
  example: Example;
  flow?: Flow;
  patterns?: Pattern[];
  onClick: () => void;
}

/**
 * Screenshot-dominant example card (Mobbin-inspired).
 * Uses shadcn Card sub-components with pt-0 for flush image.
 */
export function ExampleCard({
  example,
  flow,
  patterns = [],
  onClick,
}: ExampleCardProps) {
  const title = example.title || example.sourceProduct || "Untitled example";
  const hasScreenshot = !!example.screenshotUrl;

  // Resolve pattern names for display
  const matchedPatterns = patterns.filter((p) =>
    example.patternIds.includes(p.id)
  );

  return (
    <Card
      className="group cursor-pointer overflow-hidden border-border/50 pt-0 transition-all hover:shadow-lg hover:ring-1 hover:ring-primary/20"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* Screenshot / Placeholder area -- flush with card top */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {hasScreenshot ? (
          <Image
            src={example.screenshotUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <ExamplePlaceholder seed={example.id} />
        )}
      </div>

      <CardHeader>
        <CardTitle className="truncate text-sm group-hover:text-primary">
          {title}
        </CardTitle>
        {example.summary && (
          <CardDescription className="truncate">
            {example.summary}
          </CardDescription>
        )}
      </CardHeader>

      <CardFooter className="flex-wrap gap-1">
        {flow && (
          <Badge variant="outline" className="px-1.5 py-0 text-[10px]">
            {flow.name}
          </Badge>
        )}
        {example.regulationIds.length > 0 && (
          <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
            {example.regulationIds.join(", ")}
          </Badge>
        )}
        {matchedPatterns.length > 0 && (
          <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
            {matchedPatterns.length} pattern{matchedPatterns.length !== 1 ? "s" : ""}
          </Badge>
        )}
      </CardFooter>
    </Card>
  );
}
