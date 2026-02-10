"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { SearchBar } from "@/components/catalog/search-bar";
import { Badge } from "@/components/ui/badge";
import { FileQuestion } from "lucide-react";
import type { ExpectationTag } from "@/lib/types";

interface ExpectationsSearchClientProps {
  expectations: ExpectationTag[];
  regulationId: string;
}

export function ExpectationsSearchClient({
  expectations,
  regulationId,
}: ExpectationsSearchClientProps) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search) return expectations;
    const q = search.toLowerCase();
    return expectations.filter(
      (e) =>
        e.shortLabel.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.article.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q)
    );
  }, [expectations, search]);

  // Group by article
  const grouped = useMemo(() => {
    const map = new Map<string, ExpectationTag[]>();
    for (const exp of filtered) {
      const key = exp.article || "Other";
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(exp);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="space-y-6">
      <SearchBar value={search} onChange={setSearch} />
      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {expectations.length} expectation
        {expectations.length !== 1 ? "s" : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <FileQuestion
              className="h-8 w-8 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold">No expectations found</h3>
            <p className="max-w-sm text-sm text-muted-foreground">
              Try adjusting your search terms.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {grouped.map(([article, exps]) => (
            <section key={article} className="space-y-3">
              <h2 className="text-sm font-medium text-muted-foreground">
                {article}
              </h2>
              <div className="space-y-2">
                {exps.map((exp) => (
                  <Link
                    key={exp.id}
                    href={`/regulations/${regulationId}/expectations/${exp.id}`}
                    className="block rounded-lg border p-4 transition-all hover:shadow-sm hover:ring-1 hover:ring-primary/20"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <h3 className="text-sm font-semibold">
                          {exp.shortLabel}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {exp.description}
                        </p>
                      </div>
                      <Badge variant="outline" className="shrink-0 text-[10px]">
                        {exp.article}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
