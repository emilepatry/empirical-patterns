import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import {
  getHeuristics,
  getPatterns,
  getProperties,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Heuristics — Empirical Patterns",
  description:
    "Usability and privacy heuristics referenced by patterns and properties in the library.",
};

export default function HeuristicsPage() {
  const heuristics = getHeuristics();
  const patterns = getPatterns();
  const properties = getProperties();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Heuristics"
        description="Usability and privacy heuristics referenced by the patterns and properties in this library."
      />

      <div className="space-y-4">
        {heuristics.map((h) => {
          // Find which patterns and properties reference this heuristic
          const referencingPatterns = patterns.filter((p) =>
            p.heuristicsSupported.includes(h.id)
          );
          const referencingProperties = properties.filter((p) =>
            p.heuristicsSupported.includes(h.id)
          );

          return (
            <div
              key={h.id}
              className="rounded-lg border p-5 transition-colors hover:bg-accent/50"
            >
              <div className="space-y-2">
                <h2 className="text-base font-semibold tracking-tight">
                  {h.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {h.definition}
                </p>
              </div>

              {/* Referenced by */}
              {(referencingPatterns.length > 0 ||
                referencingProperties.length > 0) && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {referencingPatterns.map((pat) => (
                    <Link
                      key={pat.id}
                      href={`/regulations/gdpr/patterns/${pat.slug}`}
                    >
                      <Badge variant="secondary" className="text-[10px]">
                        {pat.name}
                      </Badge>
                    </Link>
                  ))}
                  {referencingProperties.map((prop) => (
                    <Link
                      key={prop.id}
                      href={`/properties/${prop.slug}`}
                    >
                      <Badge variant="outline" className="text-[10px]">
                        {prop.name}
                      </Badge>
                    </Link>
                  ))}
                </div>
              )}

              {h.sourceUrl && (
                <div className="mt-3">
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={h.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                      View source
                    </a>
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
