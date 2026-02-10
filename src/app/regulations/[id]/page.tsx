import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, FileText, Globe } from "lucide-react";
import {
  getRegulations,
  getRegulation,
  getPatternsForRegulation,
  getExpectationTagsByRegulation,
  getExamplesByRegulation,
} from "@/lib/data";

interface RegulationHubPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getRegulations().map((reg) => ({
    id: reg.id.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: RegulationHubPageProps): Promise<Metadata> {
  const { id } = await params;
  const reg = getRegulation(id.toUpperCase());
  if (!reg) return { title: "Regulation not found" };
  return {
    title: `${reg.shortName} — Empirical Patterns`,
    description: `${reg.name} — explore patterns, expectations, and examples.`,
  };
}

export default async function RegulationHubPage({ params }: RegulationHubPageProps) {
  const { id } = await params;
  const reg = getRegulation(id.toUpperCase());
  if (!reg) notFound();

  const patternCount = getPatternsForRegulation(reg.id).length;
  const expectationCount = getExpectationTagsByRegulation(reg.id).length;
  const exampleCount = getExamplesByRegulation(reg.id).length;
  const regPath = `/regulations/${id}`;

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
        <span className="text-foreground">{reg.shortName}</span>
      </nav>

      {/* Header */}
      <div className="mb-10 max-w-3xl space-y-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {reg.name}
          </h1>
          <Badge variant="outline">
            <Globe className="mr-1 h-3 w-3" />
            {reg.jurisdiction}
          </Badge>
        </div>
        {reg.notes && (
          <p className="text-lg leading-relaxed text-muted-foreground">
            {reg.notes}
          </p>
        )}
        {reg.url && (
          <a
            href={reg.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm text-primary underline-offset-4 transition-colors hover:underline"
          >
            Official text
          </a>
        )}
      </div>

      {/* Navigation cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link href={`${regPath}/browse`}>
          <Card className="h-full transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
            <CardHeader className="flex flex-row items-start gap-3 space-y-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Search className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="text-sm">Browse examples</CardTitle>
                <CardDescription className="text-xs">
                  {exampleCount} example{exampleCount !== 1 ? "s" : ""} tagged
                  with {reg.shortName}
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>

        <Link href={`${regPath}/patterns`}>
          <Card className="h-full transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
            <CardHeader className="flex flex-row items-start gap-3 space-y-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="text-sm">Pattern categories</CardTitle>
                <CardDescription className="text-xs">
                  {patternCount} pattern{patternCount !== 1 ? "s" : ""} mapped
                  to {reg.shortName}
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>

        <Link href={`${regPath}/expectations`}>
          <Card className="h-full transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
            <CardHeader className="flex flex-row items-start gap-3 space-y-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <CardTitle className="text-sm">
                  Expectations dictionary
                </CardTitle>
                <CardDescription className="text-xs">
                  {expectationCount} expectation
                  {expectationCount !== 1 ? "s" : ""} derived from{" "}
                  {reg.shortName}
                </CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </main>
  );
}
