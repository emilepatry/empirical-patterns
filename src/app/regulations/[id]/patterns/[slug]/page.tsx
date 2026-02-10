import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  BookOpen,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  getRegulations,
  getRegulation,
  getPatternsForRegulation,
  getPatternBySlug,
  getPropertiesForPattern,
  getExamplesByPattern,
  getExpectationTag,
  getFlow,
} from "@/lib/data";
import { ExampleCard } from "@/components/catalog/example-card";
import { PatternExamplesClient } from "./pattern-examples-client";

interface RegPatternDetailPageProps {
  params: Promise<{ id: string; slug: string }>;
}

export function generateStaticParams() {
  const results: Array<{ id: string; slug: string }> = [];
  for (const reg of getRegulations()) {
    for (const pattern of getPatternsForRegulation(reg.id)) {
      results.push({
        id: reg.id.toLowerCase(),
        slug: pattern.slug,
      });
    }
  }
  return results;
}

export async function generateMetadata({
  params,
}: RegPatternDetailPageProps): Promise<Metadata> {
  const { id, slug } = await params;
  const reg = getRegulation(id.toUpperCase());
  const pattern = getPatternBySlug(slug);
  if (!reg || !pattern) return { title: "Not found" };
  return {
    title: `${pattern.name} (${reg.shortName}) — Empirical Patterns`,
    description: pattern.definitionLong || pattern.definition,
  };
}

export default async function RegPatternDetailPage({
  params,
}: RegPatternDetailPageProps) {
  const { id, slug } = await params;
  const reg = getRegulation(id.toUpperCase());
  const pattern = getPatternBySlug(slug);
  if (!reg || !pattern) notFound();

  const typicalProps = getPropertiesForPattern(pattern.id);
  const examples = getExamplesByPattern(pattern.id).filter((ex) =>
    ex.regulationIds.includes(reg.id)
  );

  // Filter expectations for this regulation
  const regExpectations = pattern.gdprExpectations.filter((ge) =>
    ge.expectationId.startsWith(reg.id)
  );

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
          href={`/regulations/${id}/patterns`}
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Patterns
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{pattern.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 max-w-3xl space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {pattern.name}
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {pattern.definitionLong || pattern.definition}
        </p>
      </div>

      <div className="max-w-3xl space-y-8">
        {/* Use cases */}
        {pattern.useCases.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
              Use cases
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {pattern.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {uc}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Design guidance */}
        {pattern.designGuidance.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <Lightbulb className="h-4 w-4 text-primary" aria-hidden="true" />
              Design guidance
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {pattern.designGuidance.map((g) => (
                <li key={g} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {g}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Pitfalls */}
        {pattern.pitfalls.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <AlertTriangle
                className="h-4 w-4 text-destructive"
                aria-hidden="true"
              />
              Pitfalls
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {pattern.pitfalls.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive" />
                  {p}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Evaluative questions */}
        {pattern.evaluativeQuestions.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <HelpCircle
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              Evaluative questions
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {pattern.evaluativeQuestions.map((q) => (
                <li key={q} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {q}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Mapped expectations for this regulation */}
        {regExpectations.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <ShieldCheck
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              {reg.shortName} expectations
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {regExpectations.map((ge) => {
                const tag = getExpectationTag(ge.expectationId);
                return (
                  <Link
                    key={ge.expectationId}
                    href={`/regulations/${id}/expectations/${ge.expectationId}`}
                  >
                    <Badge
                      variant={
                        ge.strength === "Primary" ? "default" : "secondary"
                      }
                      className="text-[11px]"
                      title={tag?.description}
                    >
                      {tag?.shortLabel ||
                        ge.expectationId.replace(/^GDPR-/, "")}
                      <span className="ml-1 opacity-70">({ge.strength})</span>
                    </Badge>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Typical properties */}
        {typicalProps.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-sm font-medium">
              Typical privacy properties
            </h2>
            <div className="flex flex-wrap gap-2">
              {typicalProps.map(({ property, strength }) => (
                <Link
                  key={property.id}
                  href={`/properties/${property.slug}`}
                >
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

        {/* Evidence */}
        {pattern.evidenceIds.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <BookOpen
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              Evidence sources
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {pattern.evidenceIds.map((eId) => (
                <Link key={eId} href="/evidence">
                  <Badge variant="outline">{eId}</Badge>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <Separator className="my-8" />

      {/* Examples */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">
          Examples ({examples.length})
        </h2>
        {examples.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No examples have been added for this pattern yet.{" "}
            <Link
              href={`/regulations/${id}/browse`}
              className="text-primary underline-offset-4 hover:underline"
            >
              Browse all {reg.shortName} examples
            </Link>
          </p>
        ) : (
          <PatternExamplesClient examples={examples} />
        )}
      </section>
    </main>
  );
}
