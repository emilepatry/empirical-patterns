import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  getFlows,
  getFlowBySlug,
  getPatternsForFlow,
  getPropertiesForPattern,
  getExamplesByFlow,
  getFlowsGrouped,
  getPatterns,
  getProperties,
  getFacetCategories,
  getRegulations,
  getFacetValue,
  getExpectationTag,
  getRegulation,
  getFlow,
} from "@/lib/data";
import { FlowDetailClient } from "./flow-detail-client";

interface FlowDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getFlows().map((flow) => ({
    slug: flow.slug,
  }));
}

export async function generateMetadata({
  params,
}: FlowDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const flow = getFlowBySlug(slug);
  if (!flow) return { title: "Flow not found" };
  return {
    title: `${flow.name} — Empirical Patterns`,
    description: flow.definition,
  };
}

export default async function FlowDetailPage({ params }: FlowDetailPageProps) {
  const { slug } = await params;
  const flow = getFlowBySlug(slug);
  if (!flow) notFound();

  const recommendedPatterns = getPatternsForFlow(flow.id);
  const examples = getExamplesByFlow(flow.id);
  const allFlows = getFlows();
  const flowGroups = getFlowsGrouped();
  const patterns = getPatterns();
  const properties = getProperties();
  const facetCategories = getFacetCategories();
  const regulations = getRegulations();

  // Derive unique properties from recommended patterns
  const derivedPropertyMap = new Map<
    string,
    { name: string; slug: string; strength: string }
  >();
  for (const { pattern } of recommendedPatterns) {
    const props = getPropertiesForPattern(pattern.id);
    for (const { property, strength } of props) {
      if (!derivedPropertyMap.has(property.id)) {
        derivedPropertyMap.set(property.id, {
          name: property.name,
          slug: property.slug,
          strength,
        });
      }
    }
  }
  const derivedProperties = Array.from(derivedPropertyMap.values());

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link
          href="/flows"
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Flows
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{flow.name}</span>
      </nav>

      {/* Flow header */}
      <div className="mb-8 max-w-3xl space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {flow.name}
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {flow.definition}
        </p>
      </div>

      {/* Recommended patterns */}
      {recommendedPatterns.length > 0 && (
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">
            Recommended pattern categories
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedPatterns.map(({ pattern, priority, notes }) => (
              <Link
                key={pattern.id}
                href={`/regulations/gdpr/patterns/${pattern.slug}`}
                className="group rounded-lg border p-4 transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold group-hover:text-primary">
                    {pattern.name}
                  </h3>
                  <Badge
                    variant={priority === "High" ? "default" : "secondary"}
                    className="shrink-0 text-[10px]"
                  >
                    {priority}
                  </Badge>
                </div>
                {notes && (
                  <p className="mt-1 text-xs text-muted-foreground">{notes}</p>
                )}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Derived properties */}
      {derivedProperties.length > 0 && (
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">
            Related privacy properties
          </h2>
          <div className="flex flex-wrap gap-2">
            {derivedProperties.map((prop) => (
              <Link key={prop.slug} href={`/properties/${prop.slug}`}>
                <Badge
                  variant={
                    prop.strength === "Primary" ? "default" : "secondary"
                  }
                  className="text-xs"
                >
                  {prop.name}
                </Badge>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Separator className="mb-8" />

      {/* Examples browser locked to this flow */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">
          Examples for this flow
        </h2>
        <FlowDetailClient
          examples={examples}
          allExamples={examples}
          flows={allFlows}
          flowGroups={flowGroups}
          patterns={patterns}
          properties={properties}
          facetCategories={facetCategories}
          regulations={regulations}
          lockedFlowId={flow.id}
        />
      </section>
    </main>
  );
}
