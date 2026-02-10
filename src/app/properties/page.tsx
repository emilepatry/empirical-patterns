import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getProperties } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Properties — Empirical Patterns",
  description:
    "Browse privacy properties — observable qualities of interfaces that reflect privacy-by-design principles.",
};

export default function PropertiesIndexPage() {
  const properties = getProperties();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Privacy properties"
        description="Observable qualities of interfaces that reflect privacy-by-design principles. Each property describes what to look for and how to design for it."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {properties.map((prop) => (
          <Link key={prop.id} href={`/properties/${prop.slug}`}>
            <Card className="h-full transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
              <CardContent className="space-y-3 p-4">
                <h2 className="text-base font-semibold tracking-tight">
                  {prop.name}
                </h2>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {prop.definition}
                </p>
                <p className="line-clamp-1 text-xs text-muted-foreground">
                  <strong className="text-foreground">How to spot:</strong>{" "}
                  {prop.howToSpot}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-[11px]">
                    {prop.evidenceIds.length} evidence source
                    {prop.evidenceIds.length !== 1 ? "s" : ""}
                  </Badge>
                  <Badge variant="outline" className="text-[11px]">
                    {prop.gdprExpectations.length} expectation
                    {prop.gdprExpectations.length !== 1 ? "s" : ""}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
