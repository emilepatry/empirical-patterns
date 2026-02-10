import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  BookOpen,
  ShieldCheck,
  Eye,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  getProperties,
  getPropertyBySlug,
  getEvidenceForProperty,
  getHeuristic,
  getExpectationTag,
  getExamplesByProperty,
  getPatterns,
  getFacetCategories,
  getFacetValue,
  getRegulation,
  getFlow,
} from "@/lib/data";
import { PropertyExamplesClient } from "./property-examples-client";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProperties().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const prop = getPropertyBySlug(slug);
  if (!prop) return { title: "Property not found" };
  return {
    title: `${prop.name} — Empirical Patterns`,
    description: prop.definitionLong || prop.definition,
  };
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { slug } = await params;
  const prop = getPropertyBySlug(slug);
  if (!prop) notFound();

  const evidence = getEvidenceForProperty(prop.id);
  const examples = getExamplesByProperty(prop.id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-muted-foreground">
        <Link
          href="/properties"
          className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Properties
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{prop.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8 max-w-3xl space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {prop.name}
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          {prop.definitionLong || prop.definition}
        </p>
      </div>

      <div className="max-w-3xl space-y-8">
        {/* How to spot */}
        {prop.howToSpotDetailed.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <Eye className="h-4 w-4 text-primary" aria-hidden="true" />
              How to spot
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {prop.howToSpotDetailed.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Design moves */}
        {prop.designMoves.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <Lightbulb className="h-4 w-4 text-primary" aria-hidden="true" />
              Design moves
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {prop.designMoves.map((m) => (
                <li key={m} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {m}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Pitfalls */}
        {prop.pitfalls.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <AlertTriangle
                className="h-4 w-4 text-destructive"
                aria-hidden="true"
              />
              Pitfalls
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {prop.pitfalls.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive" />
                  {p}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Evaluative questions */}
        {prop.evaluativeQuestions.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <HelpCircle
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              Evaluative questions
            </h2>
            <ul className="space-y-1 text-sm text-muted-foreground">
              {prop.evaluativeQuestions.map((q) => (
                <li key={q} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {q}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Heuristics */}
        {prop.heuristicsSupported.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-sm font-medium">Supported heuristics</h2>
            <div className="flex flex-wrap gap-1.5">
              {prop.heuristicsSupported.map((hId) => {
                const h = getHeuristic(hId);
                return (
                  <Link key={hId} href="/heuristics">
                    <Badge variant="outline" className="text-xs">
                      {h?.name || hId}
                    </Badge>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Evidence */}
        {evidence.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <BookOpen
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              Evidence sources
            </h2>
            <div className="space-y-2">
              {evidence.map((e) => (
                <div
                  key={e.id}
                  className="rounded-lg border p-3 text-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium">{e.title}</p>
                    <Badge variant="outline" className="shrink-0 text-[10px]">
                      {e.year}
                    </Badge>
                  </div>
                  {e.notes && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {e.notes}
                    </p>
                  )}
                  {e.url && (
                    <a
                      href={e.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs text-primary underline-offset-4 hover:underline"
                    >
                      View source
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* GDPR expectations */}
        {prop.gdprExpectations.length > 0 && (
          <section className="space-y-2">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <ShieldCheck
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              GDPR expectations
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {prop.gdprExpectations.map((ge) => {
                const tag = getExpectationTag(ge.expectationId);
                return (
                  <Link
                    key={ge.expectationId}
                    href={`/regulations/gdpr/expectations/${ge.expectationId}`}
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
      </div>

      <Separator className="my-8" />

      {/* Examples */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold tracking-tight">
          Examples ({examples.length})
        </h2>
        {examples.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No examples have been tagged with this property yet.{" "}
            <Link
              href="/browse"
              className="text-primary underline-offset-4 hover:underline"
            >
              Browse all examples
            </Link>
          </p>
        ) : (
          <PropertyExamplesClient examples={examples} />
        )}
      </section>
    </main>
  );
}
