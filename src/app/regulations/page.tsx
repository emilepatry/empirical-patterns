import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Globe, ShieldCheck, BookOpen } from "lucide-react";
import {
  getRegulations,
  getPatternsForRegulation,
  getExpectationTagsByRegulation,
  getExamplesByRegulation,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Regulations — Empirical Patterns",
  description:
    "Browse privacy regulations and their mapped patterns, expectations, and examples.",
};

export default function RegulationsIndexPage() {
  const regulations = getRegulations();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Regulations"
        description="Explore privacy regulations and their mapped patterns, expectations, and real-world examples. Start with a regulation to see how it translates into actionable design guidance."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {regulations.map((reg) => {
          const patternCount = getPatternsForRegulation(reg.id).length;
          const expectationCount = getExpectationTagsByRegulation(
            reg.id
          ).length;
          const exampleCount = getExamplesByRegulation(reg.id).length;

          return (
            <Link key={reg.id} href={`/regulations/${reg.id.toLowerCase()}`}>
              <Card className="h-full transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
                <CardContent className="space-y-3 p-5">
                  <div className="flex items-start justify-between">
                    <h2 className="text-lg font-semibold tracking-tight">
                      {reg.shortName}
                    </h2>
                    <Badge variant="outline" className="text-[11px]">
                      <Globe className="mr-1 h-3 w-3" />
                      {reg.jurisdiction}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{reg.name}</p>
                  {reg.notes && (
                    <p className="text-xs text-muted-foreground">{reg.notes}</p>
                  )}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {patternCount > 0 && (
                      <Badge variant="secondary" className="text-[11px]">
                        {patternCount} pattern
                        {patternCount !== 1 ? "s" : ""}
                      </Badge>
                    )}
                    {expectationCount > 0 && (
                      <Badge variant="secondary" className="text-[11px]">
                        {expectationCount} expectation
                        {expectationCount !== 1 ? "s" : ""}
                      </Badge>
                    )}
                    {exampleCount > 0 && (
                      <Badge variant="secondary" className="text-[11px]">
                        {exampleCount} example
                        {exampleCount !== 1 ? "s" : ""}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Upcoming regulations placeholder */}
      <div className="mt-8 rounded-lg border border-dashed p-6 text-center">
        <p className="text-sm text-muted-foreground">
          More regulations coming soon — CCPA, PIPEDA, LGPD, and others are
          planned for future releases.
        </p>
      </div>
    </main>
  );
}
