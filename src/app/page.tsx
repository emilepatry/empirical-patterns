import Link from "next/link";
import Image from "next/image";
import { LoadingIntro } from "@/components/loading-intro";
import { Button } from "@/components/ui/button";
import {
  Clock,
  ShieldCheck,
  Users,
  ArrowRight,
  Layers,
  FileText,
  Scale,
  Search,
  BookOpen,
  Filter,
} from "lucide-react";
import { getFlows, getPatterns, getExpectationTags } from "@/lib/data";

export default function Home() {
  const flowCount = getFlows().length;
  const patternCount = getPatterns().length;
  const expectationCount = getExpectationTags().length;

  return (
    <>
      <LoadingIntro />

      <main>
        {/* ── Hero ── */}
        <section className="px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6">
              Let&rsquo;s Make Digital Experiences&nbsp;Safer
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              A catalog of privacy-focused UI design patterns intended to
              support designers in creating stronger privacy compliance
              solutions for various regulations.
            </p>

            {/* CTAs */}
            <div className="mb-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/browse">
                  Browse the library
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/flows">Explore flows</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Layers
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <strong className="text-foreground">{flowCount}</strong> UI
                flows
              </span>
              <span
                className="hidden h-4 w-px bg-border sm:block"
                aria-hidden="true"
              />
              <span className="flex items-center gap-2">
                <FileText
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <strong className="text-foreground">
                  {patternCount}
                </strong>{" "}
                pattern categories
              </span>
              <span
                className="hidden h-4 w-px bg-border sm:block"
                aria-hidden="true"
              />
              <span className="flex items-center gap-2">
                <Scale
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                <strong className="text-foreground">
                  {expectationCount}
                </strong>{" "}
                regulatory expectations
              </span>
            </div>

            {/* University logos */}
            <div className="mt-10 flex items-center justify-center gap-12 opacity-60">
              <Image
                src="/images/logos/Carleton-black.png"
                alt="Carleton University — Human-Computer Interaction"
                width={280}
                height={40}
                className="h-8 w-auto sm:h-10 dark:hidden"
              />
              <Image
                src="/images/logos/Carleton-white.png"
                alt="Carleton University — Human-Computer Interaction"
                width={280}
                height={40}
                className="hidden h-8 w-auto sm:h-10 dark:block"
              />
              <Image
                src="/images/logos/uWaterloo-black.png"
                alt="University of Waterloo"
                width={280}
                height={72}
                className="h-14 w-auto sm:h-[72px] dark:hidden"
              />
              <Image
                src="/images/logos/uWaterloo-white.png"
                alt="University of Waterloo"
                width={280}
                height={72}
                className="hidden h-14 w-auto sm:h-[72px] dark:block"
              />
            </div>
          </div>
        </section>

        {/* ── Feature 1: Pattern catalog (text left, image right) ── */}
        <section className="border-t bg-muted/30 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="max-w-lg">
              <h3 className="mb-4">A catalog of validated patterns</h3>
              <p className="mb-6 text-muted-foreground">
                Start with proven UI patterns instead of designing from scratch.
                Each pattern includes design guidance, common pitfalls, and
                evaluative questions so you can move faster with confidence.
              </p>
              <Button variant="outline" asChild>
                <Link href="/browse">
                  Browse patterns
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="/images/pattern-library-box.png"
                alt="Illustration of a wooden tray holding stacked UI pattern cards"
                width={520}
                height={400}
                className="w-full max-w-md rounded-3xl lg:max-w-lg"
                priority
              />
            </div>
          </div>
        </section>

        {/* ── Feature 2: Privacy regulation (image left, text right) ── */}
        <section className="border-t px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="order-2 flex items-center justify-center lg:order-1">
              <Image
                src="/images/privacy-library-book.png"
                alt="Illustration of a book with a lock, representing privacy regulation"
                width={520}
                height={400}
                className="w-full max-w-md rounded-3xl lg:max-w-lg"
              />
            </div>
            <div className="order-1 max-w-lg lg:order-2">
              <h3 className="mb-4">Grounded in privacy regulation</h3>
              <p className="mb-6 text-muted-foreground">
                Every pattern is mapped to real regulatory expectations across
                GDPR, CCPA, PIPEDA, LGPD, HIPAA, and more. Evidence-based
                guidance helps you lower compliance risk while building
                interfaces that people trust.
              </p>
              <Button variant="outline" asChild>
                <Link href="/regulations">
                  View regulations
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="border-t bg-muted/30 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className="mb-3 text-xl font-semibold tracking-tight sm:text-2xl">
                How it works
              </h2>
              <p className="mx-auto max-w-xl text-muted-foreground">
                Find privacy-respecting UI patterns for your design work in
                three steps
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
              {/* Step 1 */}
              <div className="rounded-2xl bg-background p-6 sm:p-8">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Search
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mb-2 text-base font-semibold">Pick a flow</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Choose a flow that matches the feature you are designing
                  &mdash; like authentication, consent, or data export.
                </p>
              </div>

              {/* Step 2 */}
              <div className="rounded-2xl bg-background p-6 sm:p-8">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <BookOpen
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mb-2 text-base font-semibold">
                  Explore pattern categories
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Review patterns recommended for that flow, with design
                  guidance, pitfalls, and evaluative questions.
                </p>
              </div>

              {/* Step 3 */}
              <div className="rounded-2xl bg-background p-6 sm:p-8">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Filter
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mb-2 text-base font-semibold">
                  See real examples
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Browse examples from real products and filter by regulation,
                  device, sector, and other context.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="border-t px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
              <div className="rounded-2xl bg-muted/40 p-6 sm:p-8">
                <Clock
                  className="mb-4 h-6 w-6 text-primary"
                  aria-hidden="true"
                />
                <h3 className="mb-2 text-base font-semibold">Save time</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Start with validated patterns instead of designing from
                  scratch.
                </p>
              </div>
              <div className="rounded-2xl bg-muted/40 p-6 sm:p-8">
                <ShieldCheck
                  className="mb-4 h-6 w-6 text-primary"
                  aria-hidden="true"
                />
                <h3 className="mb-2 text-base font-semibold">Lower risk</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Evidence-based patterns grounded in regulatory guidance.
                </p>
              </div>
              <div className="rounded-2xl bg-muted/40 p-6 sm:p-8">
                <Users
                  className="mb-4 h-6 w-6 text-primary"
                  aria-hidden="true"
                />
                <h3 className="mb-2 text-base font-semibold">
                  Build user trust
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Design privacy-respecting interfaces that people feel good
                  using.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Disclaimer ── */}
        <section className="border-t px-4 py-12 sm:px-6 lg:px-8">
          <p className="mx-auto max-w-2xl text-center text-xs text-muted-foreground">
            This library is provided for academic and research purposes only.
            It does not guarantee legal or regulatory compliance.{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Read the full disclaimer
            </Link>
          </p>
        </section>
      </main>
    </>
  );
}
