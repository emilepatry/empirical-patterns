import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  getRegulations,
  getRegulation,
  getExpectationTagsByRegulation,
  getExpectationTag,
  getPatternsByExpectation,
  getPropertiesByExpectation,
  getExamplesByExpectation,
  getPatterns,
  getProperties,
  getFacetCategories,
  getFacetValue,
  getFlow,
} from "@/lib/data";
import { ExpectationExamplesClient } from "./expectation-examples-client";

interface ExpectationDetailPageProps {
  params: Promise<{ id: string; eid: string }>;
}

export function generateStaticParams() {
  const results: Array<{ id: string; eid: string }> = [];
  for (const reg of getRegulations()) {
    for (const exp of getExpectationTagsByRegulation(reg.id)) {
      results.push({
        id: reg.id.toLowerCase(),
        eid: exp.id,
      });
    }
  }
  return results;
}

export async function generateMetadata({
  params,
}: ExpectationDetailPageProps): Promise<Metadata> {
  const { id, eid } = await params;
  const reg = getRegulation(id.toUpperCase());
  const exp = getExpectationTag(eid);
  if (!reg || !exp) return { title: "Not found" };
  return {
    title: `${exp.shortLabel} — ${reg.shortName} — Empirical Patterns`,
    description: exp.description,
  };
}

export default async function ExpectationDetailPage({
  params,
}: ExpectationDetailPageProps) {
  const { id, eid } = await params;
  const reg = getRegulation(id.toUpperCase());
  const exp = getExpectationTag(eid);
  if (!reg || !exp) notFound();

  const mappedPatterns = getPatternsByExpectation(eid);
  const mappedProperties = getPropertiesByExpectation(eid);
  const examples = getExamplesByExpectation(eid);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link
          href="/regulations"
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Regulations
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/regulations/${id}`}
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          {reg.shortName}
        </Link>
        <span className="mx-2">/</span>
        <Link
          href={`/regulations/${id}/expectations`}
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Expectations
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{exp.shortLabel}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 max-w-3xl space-y-3">
        <div className="flex items-start gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {exp.shortLabel}
          </h1>
          <Badge variant="outline">{exp.article}</Badge>
        </div>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {exp.description}
        </p>
        {exp.articleUrl && (
          <Button variant="outline" size="sm" asChild>
            <a
              href={exp.articleUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
              View official text ({exp.article})
            </a>
          </Button>
        )}
      </div>

      {/* Mapped patterns */}
      {mappedPatterns.length > 0 && (
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">
            Mapped pattern categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {mappedPatterns.map(({ pattern, strength }) => (
              <Link
                key={pattern.id}
                href={`/regulations/${id}/patterns/${pattern.slug}`}
              >
                <Badge
                  variant={strength === "Primary" ? "default" : "secondary"}
                  className="text-xs"
                >
                  {pattern.name}
                  <span className="ml-1 opacity-70">({strength})</span>
                </Badge>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Mapped properties */}
      {mappedProperties.length > 0 && (
        <section className="mb-8 space-y-3">
          <h2 className="text-lg font-semibold tracking-tight">
            Mapped privacy properties
          </h2>
          <div className="flex flex-wrap gap-2">
            {mappedProperties.map(({ property, strength }) => (
              <Link key={property.id} href={`/properties/${property.slug}`}>
                <Badge
                  variant={strength === "Primary" ? "default" : "secondary"}
                  className="text-xs"
                >
                  {property.name}
                  <span className="ml-1 opacity-70">({strength})</span>
                </Badge>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Separator className="mb-8" />

      {/* Examples */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">
          Examples ({examples.length})
        </h2>
        {examples.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No examples have been tagged with this expectation yet.{" "}
            <Link
              href={`/regulations/${id}/browse`}
              className="text-primary underline-offset-4 hover:underline"
            >
              Browse all {reg.shortName} examples
            </Link>
          </p>
        ) : (
          <ExpectationExamplesClient examples={examples} />
        )}
      </section>
    </main>
  );
}
