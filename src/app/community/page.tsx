import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Separator } from "@/components/ui/separator";
import { CommunityFaq } from "./community-faq";

export const metadata: Metadata = {
  title: "Community — Empirical Patterns",
  description:
    "Explore frequently asked questions about privacy UI design and the Privacy UI Pattern Library. Share your insights and learn from the community.",
};

export default function CommunityPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        title="Privacy UI pattern community &amp; FAQ"
        description="This space supports designers in developing a stronger privacy mindset by sharing questions, reflections, and practice-oriented insights related to privacy-respectful interface design."
      />

      <p className="mb-10 max-w-2xl text-sm text-muted-foreground">
        All submissions are reviewed prior to publication to ensure relevance,
        quality, and alignment with the goals of this research-led library.
      </p>

      {/* FAQ */}
      <section className="mb-16 space-y-6">
        <h2 className="text-xl font-semibold tracking-tight">
          Frequently asked questions
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground">
          Select a question to expand the answer. Only one question may be
          expanded at a time.
        </p>
        <CommunityFaq />
      </section>

      <Separator className="mb-16" />

      {/* Data handling */}
      <section className="space-y-8">
        <h2 className="text-xl font-semibold tracking-tight">
          Data handling &amp; privacy
        </h2>

        <div className="max-w-2xl space-y-6">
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
            <h3 className="text-sm font-semibold">
              Retention &amp; removal
            </h3>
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
        </div>
      </section>
    </main>
  );
}
