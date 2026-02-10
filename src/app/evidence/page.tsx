import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import {
  getEvidenceSources,
  getPattern,
  getProperty,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Evidence Sources — Empirical Patterns",
  description:
    "Regulatory guidelines, academic research, and industry references supporting the patterns and properties.",
};

export default function EvidencePage() {
  const evidence = getEvidenceSources();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Evidence sources"
        description="Regulatory guidelines, academic research, and industry references that support the patterns and properties in this library."
      />

      <div className="space-y-4">
        {evidence.map((e) => {
          const linkedPatterns = e.appliesToPatternIds
            .map((id) => getPattern(id))
            .filter(Boolean);
          const linkedProperties = e.appliesToPropertyIds
            .map((id) => getProperty(id))
            .filter(Boolean);

          return (
            <div
              key={e.id}
              className="rounded-lg border p-5 transition-colors hover:bg-accent/50"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="text-base font-semibold tracking-tight">
                    {e.title}
                  </h2>
                  {e.notes && (
                    <p className="text-sm text-muted-foreground">{e.notes}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge variant="outline" className="text-[11px]">
                    {e.year}
                  </Badge>
                  <Badge variant="secondary" className="text-[11px]">
                    {e.evidenceType}
                  </Badge>
                </div>
              </div>

              {/* Links to patterns / properties */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {linkedPatterns.map(
                  (pat) =>
                    pat && (
                      <Link
                        key={pat.id}
                        href={`/regulations/gdpr/patterns/${pat.slug}`}
                      >
                        <Badge variant="secondary" className="text-[10px]">
                          {pat.name}
                        </Badge>
                      </Link>
                    )
                )}
                {linkedProperties.map(
                  (prop) =>
                    prop && (
                      <Link
                        key={prop.id}
                        href={`/properties/${prop.slug}`}
                      >
                        <Badge variant="outline" className="text-[10px]">
                          {prop.name}
                        </Badge>
                      </Link>
                    )
                )}
              </div>

              {e.url && (
                <div className="mt-3">
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={e.url}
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
