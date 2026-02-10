import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { getFlowsGrouped, getExampleCountsByFlow } from "@/lib/data";

export const metadata: Metadata = {
  title: "Flows — Empirical Patterns",
  description:
    "Browse UI flows organized by category. Each flow maps to recommended privacy patterns and real-world examples.",
};

export default function FlowsIndexPage() {
  const flowGroups = getFlowsGrouped();
  const exampleCounts = getExampleCountsByFlow();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="UI flows"
        description="Browse privacy-relevant UI flows organized by category. Each flow includes recommended pattern categories and real-world examples."
      />

      <div className="space-y-10">
        {flowGroups.map(({ category, flows }) => (
          <section key={category.id} className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight">
              {category.name}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {flows.map((flow) => {
                const exCount = exampleCounts[flow.id] || 0;
                return (
                  <Link
                    key={flow.id}
                    href={`/flows/${flow.slug}`}
                    className="group rounded-lg border p-4 transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20"
                  >
                    <h3 className="text-sm font-semibold group-hover:text-primary">
                      {flow.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {flow.definition}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      {flow.recommendedPatterns.length > 0 && (
                        <Badge variant="secondary" className="text-[11px]">
                          {flow.recommendedPatterns.length} pattern
                          {flow.recommendedPatterns.length !== 1 ? "s" : ""}
                        </Badge>
                      )}
                      {exCount > 0 && (
                        <Badge variant="outline" className="text-[11px]">
                          {exCount} example{exCount !== 1 ? "s" : ""}
                        </Badge>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
