"use client";

import Link from "next/link";
import {
  ExternalLink,
  Figma,
  Image as ImageIcon,
  Tag,
  ShieldCheck,
  Layers,
  FileText,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import type {
  Example,
  Flow,
  Pattern,
  Property,
  FacetCategory,
  FacetValue,
  ExpectationTag,
  Regulation,
} from "@/lib/types";

interface ExampleDetailProps {
  example: Example | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Resolved data for display
  flow?: Flow;
  patterns?: Pattern[];
  properties?: Property[];
  facetCategories?: FacetCategory[];
  resolveFacetValue?: (id: string) => FacetValue | undefined;
  resolveExpectation?: (id: string) => ExpectationTag | undefined;
  resolveRegulation?: (id: string) => Regulation | undefined;
}

export function ExampleDetail({
  example,
  open,
  onOpenChange,
  flow,
  patterns = [],
  properties = [],
  facetCategories = [],
  resolveFacetValue,
  resolveExpectation,
  resolveRegulation,
}: ExampleDetailProps) {
  if (!example) return null;

  const title = example.title || `Example ${example.id}`;
  const summary = example.summary || "No description available yet.";

  const matchedPatterns = patterns.filter((p) =>
    example.patternIds.includes(p.id)
  );
  const matchedProperties = properties.filter((p) =>
    example.propertyIds.includes(p.id)
  );

  // Collect all facet tag IDs to display
  const facetEntries: Array<{ category: string; values: string[] }> = [];
  const facetFieldMap: Record<string, string[]> = {
    product_type: example.facetProductTypeIds,
    org_type: example.facetOrgTypeIds,
    sector: example.facetSectorIds,
    jurisdiction: example.facetJurisdictionIds,
    surface: example.facetSurfaceIds,
    device: example.facetDeviceIds,
    data_type: example.facetDataTypeIds,
    risk_context: example.riskContextIds,
  };

  for (const cat of facetCategories) {
    const ids = facetFieldMap[cat.id] || [];
    if (ids.length > 0) {
      facetEntries.push({ category: cat.label, values: ids });
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="text-xl font-semibold tracking-tight">
            {title}
          </SheetTitle>
          <SheetDescription className="text-sm leading-relaxed">
            {summary}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="mt-4 h-[calc(100vh-12rem)] pr-4">
          <div className="space-y-5 pb-6">
            {/* Flow */}
            {flow && (
              <div className="space-y-1.5">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
                  Primary flow
                </p>
                <Link
                  href={`/flows/${flow.slug}`}
                  className="text-sm text-primary underline-offset-4 transition-colors hover:underline"
                  onClick={() => onOpenChange(false)}
                >
                  {flow.name}
                </Link>
              </div>
            )}

            {/* Regulations */}
            {example.regulationIds.length > 0 && (
              <>
                <Separator />
                <div className="space-y-1.5">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <ShieldCheck
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    Regulations
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {example.regulationIds.map((rId) => {
                      const reg = resolveRegulation?.(rId);
                      return (
                        <Link
                          key={rId}
                          href={`/regulations/${rId.toLowerCase()}`}
                          onClick={() => onOpenChange(false)}
                        >
                          <Badge variant="default" className="text-xs">
                            {reg?.shortName || rId}
                          </Badge>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Patterns */}
            {matchedPatterns.length > 0 && (
              <>
                <Separator />
                <div className="space-y-1.5">
                  <p className="text-sm font-medium">Pattern categories</p>
                  <div className="flex flex-wrap gap-1.5">
                    {matchedPatterns.map((pat) => (
                      <Badge key={pat.id} variant="secondary" className="text-xs">
                        {pat.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Properties */}
            {matchedProperties.length > 0 && (
              <>
                <Separator />
                <div className="space-y-1.5">
                  <p className="text-sm font-medium">Privacy properties</p>
                  <div className="flex flex-wrap gap-1.5">
                    {matchedProperties.map((prop) => (
                      <Link
                        key={prop.id}
                        href={`/properties/${prop.slug}`}
                        onClick={() => onOpenChange(false)}
                      >
                        <Badge variant="outline" className="text-xs">
                          {prop.name}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* GDPR Expectation Tags */}
            {example.gdprExpectationTags.length > 0 && (
              <>
                <Separator />
                <div className="space-y-1.5">
                  <p className="text-sm font-medium">GDPR expectations</p>
                  <div className="flex flex-wrap gap-1.5">
                    {example.gdprExpectationTags.map((eId) => {
                      const exp = resolveExpectation?.(eId);
                      return (
                        <Badge
                          key={eId}
                          variant="outline"
                          className="text-[11px]"
                          title={exp?.description}
                        >
                          {exp?.shortLabel || eId.replace(/^GDPR-/, "")}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* Facet tags */}
            {facetEntries.length > 0 && (
              <>
                <Separator />
                <div className="space-y-3">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <Tag className="h-4 w-4 text-primary" aria-hidden="true" />
                    Context tags
                  </p>
                  {facetEntries.map(({ category, values }) => (
                    <div key={category} className="space-y-1">
                      <p className="text-xs text-muted-foreground">
                        {category}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {values.map((vId) => {
                          const fv = resolveFacetValue?.(vId);
                          return (
                            <Badge
                              key={vId}
                              variant="outline"
                              className="text-[11px]"
                              title={fv?.definition}
                            >
                              {fv?.label || vId}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Evaluative notes */}
            {example.evaluativeNotes && (
              <>
                <Separator />
                <div className="space-y-1.5">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <FileText
                      className="h-4 w-4 text-primary"
                      aria-hidden="true"
                    />
                    Evaluative notes
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {example.evaluativeNotes}
                  </p>
                </div>
              </>
            )}

            {/* Links */}
            {(example.sourceUrl || example.figmaUrl || example.linkToScreenshot) && (
              <>
                <Separator />
                <div className="flex flex-wrap gap-2">
                  {example.sourceUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={example.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                        Source
                      </a>
                    </Button>
                  )}
                  {example.figmaUrl && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={example.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Figma className="mr-1.5 h-3.5 w-3.5" />
                        Figma
                      </a>
                    </Button>
                  )}
                  {example.linkToScreenshot && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={example.linkToScreenshot}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ImageIcon className="mr-1.5 h-3.5 w-3.5" />
                        Screenshot
                      </a>
                    </Button>
                  )}
                </div>
              </>
            )}

            {/* Metadata footer */}
            {(example.sourceProduct || example.dateCaptured || example.curator) && (
              <>
                <Separator />
                <div className="space-y-1 text-xs text-muted-foreground">
                  {example.sourceProduct && (
                    <p>Source: {example.sourceProduct}</p>
                  )}
                  {example.dateCaptured && (
                    <p>Captured: {example.dateCaptured}</p>
                  )}
                  {example.curator && <p>Curator: {example.curator}</p>}
                </div>
              </>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
