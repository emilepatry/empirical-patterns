import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Privacy & Disclaimer — Empirical Patterns",
  description:
    "Disclaimer, analytics, and data handling information for the Privacy UI Pattern Library.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Privacy &amp; disclaimer"
        description="Information about how this site handles data, uses analytics, and the limitations of the library."
      />

      {/* Disclaimer */}
      <section className="mb-12 max-w-2xl space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Disclaimer</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          This library is provided for academic and research purposes only. It
          may not be copied, reproduced, or redistributed, in whole or in part,
          without explicit permission from the researcher. This library is
          intended to support privacy-aligned design and privacy-by-design
          practices; however, it does not guarantee legal or regulatory
          compliance.
        </p>
      </section>

      <Separator className="mb-12" />

      {/* Analytics */}
      <section className="mb-12 max-w-2xl space-y-4">
        <h2 className="text-xl font-semibold tracking-tight">Analytics</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          We use Microsoft Clarity to understand how visitors interact with our
          website through aggregated behavioral metrics, heatmaps, and session
          replays. These insights help us improve site usability, content, and
          overall performance.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Usage data may be collected through first-party cookies and similar
          technologies to support site optimization and usability analysis.
          Microsoft processes this data on our behalf as an analytics service
          provider.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          For more information about how Microsoft processes data collected
          through Clarity, please review the{" "}
          <a
            href="https://privacy.microsoft.com/privacystatement"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Microsoft Privacy Statement
          </a>
          .
        </p>
      </section>

      <Separator className="mb-12" />

      {/* Data Handling */}
      <section className="max-w-2xl space-y-8">
        <h2 className="text-xl font-semibold tracking-tight">
          Data handling
        </h2>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Data collection notice</h3>
          <p className="text-sm text-muted-foreground">
            Only the information provided in this form will be collected.
            Providing an email address is optional and will be used solely for
            follow-up related to your submission.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Data use statement</h3>
          <p className="text-sm text-muted-foreground">
            Submitted questions and responses are reviewed for relevance and
            quality. Approved content may be displayed publicly. Personal
            identifiers are not required and should not be included in
            submissions.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Retention &amp; removal</h3>
          <p className="text-sm text-muted-foreground">
            Submissions and responses may be edited or removed at any time.
            Contributors may request removal of their content by contacting the
            research team.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Legal disclaimer</h3>
          <p className="text-sm text-muted-foreground">
            This community and library support privacy-aware design practices
            but do not provide legal advice or guarantee regulatory compliance.
          </p>
        </div>
      </section>
    </main>
  );
}
