import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Layers,
  SlidersHorizontal,
  FileText,
  ShieldCheck,
  BookOpen,
  Eye,
  FlaskConical,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Methods — Empirical Patterns",
  description:
    "Understand the library model: how flows, facets, patterns, properties, expectations, and examples relate.",
};

const MODEL_CONCEPTS = [
  {
    icon: Layers,
    title: "UI flows",
    description:
      "Privacy-relevant user journeys organized by category (e.g., authentication, consent, data export). Flows are the primary entry point for browsing the library.",
    link: "/flows",
    linkLabel: "Browse flows",
  },
  {
    icon: SlidersHorizontal,
    title: "Facets",
    description:
      "Context dimensions (product type, device, sector, jurisdiction, etc.) used to filter examples and find relevant implementations for your specific situation.",
    link: "/browse",
    linkLabel: "Browse with filters",
  },
  {
    icon: FileText,
    title: "Pattern categories",
    description:
      "Reusable privacy UI patterns (e.g., just-in-time notices, consent mechanisms, privacy hubs) with design guidance, pitfalls, and evaluative questions.",
    link: "/regulations/gdpr/patterns",
    linkLabel: "View patterns",
  },
  {
    icon: Eye,
    title: "Privacy properties",
    description:
      "Observable qualities of interfaces that reflect privacy-by-design principles (e.g., symmetry, equal friction, data minimization). Properties describe what to look for in a design.",
    link: "/properties",
    linkLabel: "View properties",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory expectations",
    description:
      "Specific requirements derived from regulation articles (currently GDPR). Each expectation maps to patterns and properties that address it.",
    link: "/regulations/gdpr/expectations",
    linkLabel: "View expectations",
  },
  {
    icon: FlaskConical,
    title: "Examples",
    description:
      "Real-world UI implementations captured from actual products and services, tagged with flows, patterns, properties, facets, and regulatory expectations.",
    link: "/browse",
    linkLabel: "Browse examples",
  },
];

export default function MethodsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Methods"
        description="How the Empirical Patterns library is structured, how concepts relate to each other, and how evidence is used."
      />

      {/* Library model */}
      <section className="mb-12 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">Library model</h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          The library organizes privacy design knowledge into six interconnected
          concepts. Each concept serves a different purpose in helping designers
          translate regulatory requirements into actionable interface decisions.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MODEL_CONCEPTS.map((concept) => {
            const Icon = concept.icon;
            return (
              <Card
                key={concept.title}
                className="transition-colors hover:bg-accent/50"
              >
                <CardHeader className="flex flex-row items-start gap-3 space-y-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-sm">{concept.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <CardDescription>{concept.description}</CardDescription>
                  <Link
                    href={concept.link}
                    className="inline-flex items-center gap-1 text-xs text-primary underline-offset-4 transition-colors hover:underline"
                  >
                    {concept.linkLabel}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Separator className="mb-12" />

      {/* Mapping rubric */}
      <section className="mb-12 max-w-3xl space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          Mapping rubric
        </h2>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">Flow to pattern:</strong> Each
            flow recommends pattern categories based on the types of privacy
            decisions and data practices typical in that user journey. Priorities
            (High/Med/Low) reflect how central the pattern is to the flow.
          </p>
          <p>
            <strong className="text-foreground">
              Pattern/property to expectations:
            </strong>{" "}
            Patterns and properties map to regulatory expectation tags based on
            which requirements they address. Strengths (Primary/Secondary)
            indicate how directly the pattern/property satisfies the
            expectation.
          </p>
          <p>
            <strong className="text-foreground">Example tagging:</strong>{" "}
            Examples are tagged with flows, patterns, properties, facets,
            regulations, and expectation tags. Tags are applied during curation
            based on observable characteristics of the captured UI.
          </p>
        </div>
      </section>

      <Separator className="mb-12" />

      {/* Reference pages */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">
          Reference material
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link href="/evidence">
            <Card className="transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
              <CardHeader className="flex flex-row items-start gap-3 space-y-0">
                <BookOpen className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-sm">Evidence sources</CardTitle>
                  <CardDescription className="text-xs">
                    Regulatory guidelines, academic research, and industry
                    references that support the patterns and properties.
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
          <Link href="/heuristics">
            <Card className="transition-all hover:shadow-md hover:ring-1 hover:ring-primary/20">
              <CardHeader className="flex flex-row items-start gap-3 space-y-0">
                <FlaskConical className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle className="text-sm">Heuristics</CardTitle>
                  <CardDescription className="text-xs">
                    Usability and privacy heuristics referenced by patterns and
                    properties.
                  </CardDescription>
                </div>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>
    </main>
  );
}
