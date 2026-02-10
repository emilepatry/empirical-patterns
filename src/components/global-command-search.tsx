"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Layers,
  FileText,
  ShieldCheck,
  Eye,
  Search,
} from "lucide-react";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import type { Flow, Pattern, Property, Regulation } from "@/lib/types";

interface GlobalCommandSearchProps {
  flows: Flow[];
  patterns: Pattern[];
  properties: Property[];
  regulations: Regulation[];
}

/**
 * Global command palette search. Lives in the site header / layout.
 * Accessible from any page via Cmd+K or the search trigger button.
 * Selecting an item navigates to the relevant page or applies a browse filter.
 */
export function GlobalCommandSearch({
  flows,
  patterns,
  properties,
  regulations,
}: GlobalCommandSearchProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // Cmd+K keyboard shortcut
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navigate = useCallback(
    (path: string) => {
      router.push(path);
      setOpen(false);
    },
    [router]
  );

  return (
    <>
      {/* Trigger button for the nav bar */}
      <Button
        variant="ghost"
        size="icon"
        className="hidden h-9 w-9 md:inline-flex"
        onClick={() => setOpen(true)}
        aria-label="Search library (Cmd+K)"
      >
        <Search className="h-4 w-4" />
      </Button>

      {/* Command dialog */}
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search Library"
        description="Search across flows, patterns, properties, and regulations"
      >
        <CommandInput placeholder="Search flows, patterns, properties..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          {/* Flows */}
          <CommandGroup heading="Flows">
            {flows.map((flow) => (
              <CommandItem
                key={flow.id}
                value={`flow ${flow.name} ${flow.definition}`}
                onSelect={() => navigate(`/flows/${flow.slug}`)}
              >
                <Layers className="mr-2 h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{flow.name}</span>
                  <span className="line-clamp-1 text-xs text-muted-foreground">
                    {flow.definition}
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          {/* Patterns */}
          <CommandGroup heading="Patterns">
            {patterns.map((pattern) => (
              <CommandItem
                key={pattern.id}
                value={`pattern ${pattern.name} ${pattern.definition}`}
                onSelect={() =>
                  navigate(`/regulations/gdpr/patterns/${pattern.slug}`)
                }
              >
                <FileText className="mr-2 h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{pattern.name}</span>
                  <span className="line-clamp-1 text-xs text-muted-foreground">
                    {pattern.definition}
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          {/* Properties */}
          <CommandGroup heading="Properties">
            {properties.map((prop) => (
              <CommandItem
                key={prop.id}
                value={`property ${prop.name} ${prop.definition}`}
                onSelect={() => navigate(`/properties/${prop.slug}`)}
              >
                <Eye className="mr-2 h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{prop.name}</span>
                  <span className="line-clamp-1 text-xs text-muted-foreground">
                    {prop.definition}
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          {/* Regulations */}
          <CommandGroup heading="Regulations">
            {regulations.map((reg) => (
              <CommandItem
                key={reg.id}
                value={`regulation ${reg.shortName} ${reg.name} ${reg.jurisdiction}`}
                onSelect={() =>
                  navigate(`/regulations/${reg.id.toLowerCase()}`)
                }
              >
                <ShieldCheck className="mr-2 h-4 w-4 text-muted-foreground" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">
                    {reg.shortName} &mdash; {reg.name}
                  </span>
                  <span className="line-clamp-1 text-xs text-muted-foreground">
                    {reg.jurisdiction}
                  </span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
