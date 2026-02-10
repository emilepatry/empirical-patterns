import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Globe,
  Scale,
  Tag,
  FlaskConical,
  Users,
  GraduationCap,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About — Empirical Patterns",
  description:
    "Learn about the Privacy UI Pattern Library, a research-led project developed as part of a Master's thesis in Human-Computer Interaction at Carleton University.",
};

const PLANNED_REGULATIONS = [
  {
    region: "Europe",
    items: [
      {
        name: "ePrivacy Directive",
        note: "and proposed ePrivacy Regulation",
        url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32002L0058",
      },
    ],
  },
  {
    region: "North America",
    items: [
      {
        name: "CCPA",
        note: "California Consumer Privacy Act",
        url: "https://oag.ca.gov/privacy/ccpa",
      },
      {
        name: "CPRA",
        note: "California Privacy Rights Act",
        url: "https://cppa.ca.gov/regulations/",
      },
      {
        name: "PIPEDA",
        note: "Personal Information Protection and Electronic Documents Act (Canada)",
        url: "https://laws-lois.justice.gc.ca/eng/acts/p-8.6/",
      },
      {
        name: "HIPAA",
        note: "Health Insurance Portability and Accountability Act",
        url: "https://www.hhs.gov/hipaa/index.html",
      },
      {
        name: "COPPA",
        note: "Children\u2019s Online Privacy Protection Act",
        url: "https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa",
      },
      {
        name: "GLBA",
        note: "Gramm\u2013Leach\u2013Bliley Act",
        url: "https://www.ftc.gov/business-guidance/privacy-security/gramm-leach-bliley-act",
      },
    ],
  },
] as const;

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="About this project"
        description="The Privacy UI Pattern Library is a research-led project developed as part of a Master's thesis in Human-Computer Interaction at Carleton University."
      />

      {/* Mission */}
      <section className="mb-16 max-w-2xl space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Mission</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This UI Privacy Library supports privacy by design by translating
          regulatory principles into practical, human-centred interface patterns
          that help designers make privacy-respectful decisions throughout the
          design process.
        </p>
      </section>

      {/* Why GDPR */}
      <section className="mb-16 max-w-2xl space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Why GDPR?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This research project focuses on GDPR as the foundational regulation
          due to its comprehensive privacy-by-design requirements and global
          influence on privacy legislation. The GDPR&rsquo;s emphasis on
          transparency, user control, and data minimization provides a robust
          framework for translating regulatory concepts into practical UI
          patterns.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The library&rsquo;s architecture is designed to support future
          expansion to additional privacy regulations such as CCPA, PIPEDA,
          LGPD, HIPAA, and others. This scalable approach ensures that the
          patterns and principles can be adapted to various regulatory contexts
          while maintaining their evidence-based foundation.
        </p>
      </section>

      <Separator className="mb-16" />

      {/* Researcher and Academic Context */}
      <section className="mb-16 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">
          Research team
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Researcher */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-sm">Researcher</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm font-medium">Michaela Valiquette</p>
              <p className="text-xs text-muted-foreground">
                Faculty of Science (Human-Computer Interaction), Carleton
                University
              </p>
              <a
                href="mailto:michaelavaliquette@cmail.carleton.ca"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                <Mail className="h-3 w-3" aria-hidden="true" />
                michaelavaliquette@cmail.carleton.ca
              </a>
            </CardContent>
          </Card>

          {/* Supervisor 1 */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-sm">Supervisor</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm font-medium">Dr. Leah Zhang-Kennedy</p>
              <p className="text-xs text-muted-foreground">
                School of Computer Science, Carleton University (Adjunct)
              </p>
              <p className="text-xs text-muted-foreground">
                Stratford School of Interaction Design and Business, University
                of Waterloo (Associate Professor)
              </p>
            </CardContent>
          </Card>

          {/* Supervisor 2 */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" aria-hidden="true" />
                <CardTitle className="text-sm">Supervisor</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm font-medium">Dr. Elizabeth Stobert</p>
              <p className="text-xs text-muted-foreground">
                School of Computer Science, Carleton University
              </p>
            </CardContent>
          </Card>
        </div>

        {/* University logos */}
        <div className="flex items-center justify-center gap-12">
          <Image
            src="/images/logos/Carleton-black.png"
            alt="Carleton University — Human-Computer Interaction"
            width={320}
            height={48}
            className="h-10 w-auto sm:h-12 dark:hidden"
          />
          <Image
            src="/images/logos/Carleton-white.png"
            alt="Carleton University — Human-Computer Interaction"
            width={320}
            height={48}
            className="hidden h-10 w-auto sm:h-12 dark:block"
          />
          <Image
            src="/images/logos/uWaterloo-black.png"
            alt="University of Waterloo"
            width={320}
            height={80}
            className="h-16 w-auto sm:h-20 dark:hidden"
          />
          <Image
            src="/images/logos/uWaterloo-white.png"
            alt="University of Waterloo"
            width={320}
            height={80}
            className="hidden h-16 w-auto sm:h-20 dark:block"
          />
        </div>

        {/* Academic context */}
        <div className="max-w-2xl space-y-2">
          <h3 className="text-sm font-semibold">Research context</h3>
          <p className="text-sm text-muted-foreground">
            This library was developed as part of a Master&rsquo;s thesis
            research project in the Faculty of Science (Human-Computer
            Interaction) at Carleton University, focusing on translating GDPR
            regulatory concepts into practical, human-centred interface design
            patterns.
          </p>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>
              <strong className="text-foreground">Program:</strong> Master of
              Human-Computer Interaction
            </li>
            <li>
              <strong className="text-foreground">Faculty:</strong> Faculty of
              Science, Carleton University
            </li>
            <li>
              <strong className="text-foreground">Research focus:</strong>{" "}
              Privacy by Design in User Interfaces
            </li>
          </ul>
        </div>
      </section>

      <Separator className="mb-16" />

      {/* Scope and intended use */}
      <section className="mb-16 max-w-2xl space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">
          Scope and intended use
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This library is intended for academic research and design education
          purposes. It provides a curated collection of privacy-focused UI
          patterns to support designers in exploring privacy-by-design
          principles, but it does not guarantee legal or regulatory compliance.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Designers are encouraged to use this library as a starting point for
          informed design decisions, combined with appropriate legal counsel and
          organizational privacy expertise.
        </p>
      </section>

      {/* How to cite */}
      <section className="mb-16 max-w-2xl space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">How to cite</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          If you reference this library in academic or professional work, please
          cite it as:
        </p>
        <blockquote className="rounded-lg border-l-4 border-primary/50 bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
          Valiquette, M. (2026). <em>Empirical Patterns: A Privacy UI Pattern
          Library</em>. Master&rsquo;s thesis project, Faculty of Science
          (Human-Computer Interaction), Carleton University.
        </blockquote>
      </section>

      <Separator className="mb-16" />

      {/* Future Plans */}
      <section className="space-y-10">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-xl font-semibold tracking-tight">
            Future plans
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The Privacy UI Pattern Library is an evolving, research-led
            resource. While it currently focuses on mapping privacy-focused
            interface patterns to GDPR-related regulatory concepts, its
            longer-term aim is to grow into a broader design support tool that
            helps designers engage more critically and confidently with
            privacy-respecting interface design.
          </p>
        </div>

        {/* Open Collaborative Resource */}
        <div className="max-w-2xl space-y-4">
          <h3 className="text-base font-semibold">
            Toward an open, collaborative resource
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            A key future direction is to explore how this library could
            transition into a more open and collaborative resource for designers.
            Over time, the goal is to enable designers, researchers, and
            practitioners to contribute insights, examples, and refinements
            informed by real-world design contexts.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Any future open contribution model would remain curated and
            moderated to maintain research integrity and quality, ensure
            relevance to interface-level design decisions, and support
            constructive, privacy-aware discourse.
          </p>
        </div>

        {/* Expanding Regulatory Coverage */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="text-base font-semibold">
              Expanding regulatory coverage
            </h3>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            A major next step is to expand beyond GDPR-focused mappings to
            include additional privacy and data protection frameworks across
            regions and sectors.
          </p>
          <div className="space-y-4">
            {PLANNED_REGULATIONS.map((group) => (
              <div key={group.region} className="space-y-2">
                <h4 className="text-sm font-medium">{group.region}</h4>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2 rounded-lg border p-3 transition-colors hover:bg-accent"
                    >
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.note}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Tagging */}
        <div className="max-w-2xl space-y-4">
          <div className="flex items-center gap-2">
            <Tag className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="text-base font-semibold">
              Industry and context-based tagging
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Future iterations aim to incorporate industry- and context-based
            tagging to help designers find patterns, examples, and templates that
            align with specific domains.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              "Healthcare",
              "Finance",
              "Education",
              "E-commerce",
              "Public sector",
              "Consumer apps",
              "Enterprise tools",
              "Data platforms",
            ].map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Ongoing Research */}
        <div className="max-w-2xl space-y-4">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="text-base font-semibold">
              Ongoing research and iteration
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The Privacy UI Pattern Library will continue to evolve through
            ongoing research, evaluation, and reflection. Future updates may
            include additional validated patterns and sub-patterns, expanded
            empirical and regulatory references, industry-specific examples and
            templates, community-informed questions and discussions, and
            iterative refinement based on designer feedback.
          </p>
        </div>

        {/* A Shared Goal */}
        <div className="max-w-2xl space-y-4 rounded-lg border bg-accent/30 p-6">
          <h3 className="text-base font-semibold">A shared goal</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            At its core, the long-term vision of the Privacy UI Pattern Library
            is to help make privacy-respecting interface design more
            understandable, achievable, and embedded within everyday design
            practice — supporting designers as they navigate complex regulatory,
            ethical, and domain-specific considerations while creating
            meaningful, human-centred user experiences.
          </p>
        </div>
      </section>
    </main>
  );
}
