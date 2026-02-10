"use client";

import { useEffect, useState, useCallback } from "react";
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
import type { TaxonomyFilterType } from "./browse-taxonomy-header";

interface BrowseCommandSearchProps {
  flows: Flow[];
  patterns: Pattern[];
  properties: Property[];
  regulations: Regulation[];
  onFilterApply: (type: TaxonomyFilterType, id: string) => void;
  onPatternSelect?: (pattern: Pattern) => void;
}

/**
 * Command palette search for the browse page.
 * Opens as a dialog (Cmd+K or click). Categorised results for
 * Flows, Patterns, Properties, and Regulations.
 */
export function BrowseCommandSearch({
  flows,
  patterns,
  properties,
  regulations,
  onFilterApply,
  onPatternSelect,
}: BrowseCommandSearchProps) {
  const [open, setOpen] = useState(false);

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

  const handleSelect = useCallback(
    (type: TaxonomyFilterType, id: string) => {
      onFilterApply(type, id);
      setOpen(false);
    },
    [onFilterApply]
  );

  const handlePatternClick = useCallback(
    (pattern: Pattern) => {
      if (onPatternSelect) {
        onPatternSelect(pattern);
      } else {
        onFilterApply("pattern", pattern.id);
      }
      setOpen(false);
    },
    [onFilterApply, onPatternSelect]
  );

  return (
    <>
      {/* Trigger button styled as a search input */}
      <Button
        variant="outline"
        className="relative h-10 w-full justify-start text-sm text-muted-foreground sm:w-full"
        onClick={() => setOpen(true)}
      >
        <Search className="mr-2 h-4 w-4" />
        <span>Search flows, patterns, properties&hellip;</span>
        <kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-flex">
          <span className="text-xs">&#8984;</span>K
        </kbd>
      </Button>

      {/* Command dialog */}
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search Library"
        description="Search across flows, patterns, properties, and regulations"
      >
        <CommandInput placeholder="Type to search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>

          {/* Flows */}
          <CommandGroup heading="Flows">
            {flows.map((flow) => (
              <CommandItem
                key={flow.id}
                value={`flow ${flow.name} ${flow.definition}`}
                onSelect={() => handleSelect("flow", flow.id)}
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
                onSelect={() => handlePatternClick(pattern)}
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
                onSelect={() => handleSelect("property", prop.id)}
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
                onSelect={() => handleSelect("regulation", reg.id)}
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
