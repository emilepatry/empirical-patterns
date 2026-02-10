import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  getRegulations,
  getRegulation,
  getPatternsForRegulation,
  getExampleCountsByPattern,
} from "@/lib/data";

interface RegPatternsPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getRegulations().map((reg) => ({
    id: reg.id.toLowerCase(),
  }));
}

export async function generateMetadata({
  params,
}: RegPatternsPageProps): Promise<Metadata> {
  const { id } = await params;
  const reg = getRegulation(id.toUpperCase());
  if (!reg) return { title: "Regulation not found" };
  return {
    title: `${reg.shortName} Patterns — Empirical Patterns`,
    description: `Pattern categories mapped to ${reg.name}.`,
  };
}

export default async function RegulationPatternsPage({
  params,
}: RegPatternsPageProps) {
  const { id } = await params;
  const reg = getRegulation(id.toUpperCase());
  if (!reg) notFound();

  const patterns = getPatternsForRegulation(reg.id);
  const exampleCounts = getExampleCountsByPattern();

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
        <span className="text-foreground">Patterns</span>
      </nav>

      <PageHeader
        title={`${reg.shortName} pattern categories`}
        description={`Privacy pattern categories mapped to ${reg.name}. Each pattern includes design guidance, evaluative questions, and mapped expectations.`}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {patterns.map((pattern) => {
          const exCount = exampleCounts[pattern.id] || 0;
          const gdprCount = pattern.gdprExpectations.filter((ge) =>
            ge.expectationId.startsWith(reg.id)
          ).length;

          return (
            <Link
              key={pattern.id}
              href={`/regulations/${id}/patterns/${pattern.slug}`}
            >
              <Card className="h-full transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
                <CardContent className="space-y-3 p-4">
                  <h3 className="text-base font-semibold tracking-tight">
                    {pattern.name}
                  </h3>
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {pattern.definition}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {gdprCount > 0 && (
                      <Badge variant="secondary" className="text-[11px]">
                        {gdprCount} expectation
                        {gdprCount !== 1 ? "s" : ""}
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-[11px]">
                      {pattern.typicalProperties.length} propert
                      {pattern.typicalProperties.length !== 1 ? "ies" : "y"}
                    </Badge>
                    {exCount > 0 && (
                      <Badge variant="outline" className="text-[11px]">
                        {exCount} example{exCount !== 1 ? "s" : ""}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
