import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">
            Empirical Patterns — Privacy-first UI reference for product
            designers
          </p>
          <nav className="flex items-center gap-4">
            <Link
              href="/placement-rules"
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Placement rules
            </Link>
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Privacy &amp; disclaimer
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
