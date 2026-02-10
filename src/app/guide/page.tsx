import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Library,
  Filter,
  FlaskConical,
  PenTool,
  MessageSquare,
  ShieldCheck,
  BookOpen,
  Eye,
  SlidersHorizontal,
  FileText,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Guide — Empirical Patterns",
  description:
    "Get started with the Privacy UI Pattern Library. Learn how to navigate, filter, and apply privacy-by-design patterns to your projects.",
};

const STEPS = [
  {
    number: 1,
    title: "Browse the pattern library",
    description:
      "Explore the 7 privacy patterns (currently GDPR-focused), each grounded in regulatory concepts and privacy-by-design principles.",
    icon: Library,
  },
  {
    number: 2,
    title: "Filter by context",
    description:
      "Use interactive tags to find patterns relevant to your project based on regulatory concepts, interaction types, or risk levels.",
    icon: Filter,
  },
  {
    number: 3,
    title: "Review examples and evidence",
    description:
      "Study real-world implementations from 26 examples across different products and services, supported by research citations.",
    icon: FlaskConical,
  },
  {
    number: 4,
    title: "Apply to your design",
    description:
      "Adapt the patterns to your specific interface needs, considering your users, context, and regulatory requirements.",
    icon: PenTool,
  },
  {
    number: 5,
    title: "Contribute feedback",
    description:
      "Share your questions, insights, and experiences through the Community page to help inform future iterations of the library.",
    icon: MessageSquare,
  },
] as const;

const CAPABILITIES = [
  {
    title: "Privacy-by-design support",
    description:
      "Translate privacy regulatory concepts into practical, human-centred interface patterns that support privacy-respectful design decisions.",
    icon: ShieldCheck,
  },
  {
    title: "Evidence-based patterns",
    description:
      "All patterns are grounded in research, regulatory guidance, and established privacy-by-design principles, ensuring credibility and reliability.",
    icon: BookOpen,
  },
  {
    title: "Real-world examples",
    description:
      "Learn from 26 real-world examples across actual products and services, demonstrating how patterns are applied in practice.",
    icon: Eye,
  },
  {
    title: "Interactive filtering",
    description:
      "Find patterns quickly using context-aware filtering by regulatory concept, interaction type, sensitivity level, and risk assessment.",
    icon: SlidersHorizontal,
  },
  {
    title: "Comprehensive documentation",
    description:
      "Access detailed pattern definitions, design guidelines, regulatory mappings, and evidence citations to inform your design decisions.",
    icon: FileText,
  },
  {
    title: "Community learning",
    description:
      "Engage with FAQ sections, explore common questions, and participate in discussions about privacy-aware interface design.",
    icon: Users,
  },
] as const;

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Quick start guide"
        description="Get started with the Privacy UI Pattern Library. This guide will help you navigate the library, understand its features, and apply privacy-by-design patterns to your interface projects."
      />

      {/* Steps */}
      <section className="mb-16 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">
          How to use the library
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Follow these steps to make the most of the Privacy UI Pattern Library
          and integrate privacy-respecting design patterns into your work.
        </p>
        <ol className="space-y-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className="flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-accent/50"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold">
                    <span className="text-primary">{step.number}.</span>{" "}
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <Button asChild>
          <Link href="/">Browse patterns</Link>
        </Button>
      </section>

      <Separator className="mb-16" />

      {/* Capabilities */}
      <section className="space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">
          Library uses and capabilities
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          The Privacy UI Pattern Library offers a range of features and
          capabilities designed to support privacy-by-design in interface
          development.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <Card key={cap.title} className="transition-colors hover:bg-accent/50">
                <CardHeader className="flex flex-row items-start gap-3 space-y-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-sm">{cap.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{cap.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}
