"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Flow, Regulation } from "@/lib/types";

/** Filter dimensions the taxonomy header can apply */
export type TaxonomyFilterType = "flow" | "pattern" | "property" | "regulation";

interface BrowseTaxonomyHeaderProps {
  flows: Flow[];
  regulations: Regulation[];
  onFilterApply: (type: TaxonomyFilterType, id: string) => void;
  className?: string;
}

/** Max items per column */
const ITEMS_PER_COLUMN = 5;
/** Max flow columns to display */
const MAX_FLOW_COLUMNS = 3;

/** Short 2-word labels for flows (used only in the taxonomy header view) */
const FLOW_SHORT_LABELS: Record<string, string> = {
  "FLOW-01": "Authentication",
  "FLOW-02": "Account Security",
  "FLOW-03": "Verification Gates",
  "FLOW-04": "Account Settings",
  "FLOW-05": "Profile Info",
  "FLOW-06": "Personalization",
  "FLOW-07": "Notifications",
  "FLOW-08": "Privacy Settings",
  "FLOW-09": "Shared Devices",
  "FLOW-10": "Permissions",
  "FLOW-11": "Sharing Controls",
  "FLOW-12": "External Connections",
  "FLOW-13": "Content Publishing",
  "FLOW-14": "Import / Export",
  "FLOW-15": "Messaging",
  "FLOW-16": "Communities",
  "FLOW-17": "Search",
  "FLOW-18": "Activity History",
  "FLOW-19": "Media Upload",
  "FLOW-20": "Location",
  "FLOW-21": "Checkout",
  "FLOW-22": "Subscriptions",
  "FLOW-23": "Returns",
  "FLOW-24": "Security Review",
  "FLOW-25": "Data Access",
  "FLOW-26": "Data Export",
  "FLOW-27": "Data Deletion",
  "FLOW-28": "Account Closure",
  "FLOW-29": "Support",
};

/** Upcoming regulations (not yet in the data) */
const UPCOMING_REGULATIONS = [
  { shortName: "CCPA", name: "California Consumer Privacy Act" },
  { shortName: "PIPEDA", name: "Personal Information Protection" },
  { shortName: "LGPD", name: "Lei Geral de Protecao de Dados" },
  { shortName: "HIPAA", name: "Health Insurance Portability" },
];

/**
 * Mobbin-style taxonomy header: 3 flow columns + 1 regulation column.
 * Flows span 3 columns (max 5 per col). Regulations show active + upcoming.
 * Clicking a link applies it as a filter and collapses the header.
 *
 * Hover effect: when a link is hovered for >100ms, all sibling links blur
 * and fade. On leave, blur fades out progressively after 500ms.
 */
export function BrowseTaxonomyHeader({
  flows,
  regulations,
  onFilterApply,
  className,
}: BrowseTaxonomyHeaderProps) {
  // ── Delayed blur state ──
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [blurActive, setBlurActive] = useState(false);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleEnter = useCallback((id: string) => {
    // Cancel any pending leave fade-out
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setHoveredId(id);
    // Delay onset by 100ms to prevent flash on casual pass-through
    enterTimerRef.current = setTimeout(() => setBlurActive(true), 100);
  }, []);

  const handleLeave = useCallback(() => {
    // Cancel any pending enter
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
      enterTimerRef.current = null;
    }
    setHoveredId(null);
    // Progressive fade-out: keep blur active briefly, then remove
    leaveTimerRef.current = setTimeout(() => setBlurActive(false), 500);
  }, []);

  // Chunk flows into groups of 5 for multi-column layout
  const maxFlows = ITEMS_PER_COLUMN * MAX_FLOW_COLUMNS;
  const displayFlows = flows.slice(0, maxFlows);
  const flowColumns: Flow[][] = [];
  for (let i = 0; i < displayFlows.length; i += ITEMS_PER_COLUMN) {
    flowColumns.push(displayFlows.slice(i, i + ITEMS_PER_COLUMN));
  }

  return (
    <div
      className={cn(
        "grid gap-x-10 gap-y-8 border-b pb-10",
        "grid-cols-2 lg:grid-cols-[3fr_1fr]",
        className
      )}
    >
      {/* ── Flows area (spans 3 internal columns) ── */}
      <div className="col-span-2 lg:col-span-1">
        <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Flows
        </h3>
        <div className="grid grid-cols-2 gap-x-8 gap-y-1 sm:grid-cols-3">
          {flowColumns.map((column, colIdx) => (
            <ul key={colIdx} className="space-y-1">
              {column.map((flow) => (
                <li key={flow.id}>
                  <TaxonomyLink
                    id={flow.id}
                    label={FLOW_SHORT_LABELS[flow.id] || flow.name}
                    onClick={() => onFilterApply("flow", flow.id)}
                    isBlurred={blurActive && hoveredId !== flow.id}
                    onEnter={handleEnter}
                    onLeave={handleLeave}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
        {flows.length > maxFlows && (
          <Link
            href="/flows"
            className="mt-3 inline-block text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            View all {flows.length} flows &rarr;
          </Link>
        )}
      </div>

      {/* ── Regulations column ── */}
      <div className="col-span-2 lg:col-span-1">
        <h3 className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Regulations
        </h3>
        <ul className="space-y-1">
          {/* Active regulations from data */}
          {regulations.map((reg) => (
            <li key={reg.id}>
              <TaxonomyLink
                id={reg.id}
                label={reg.shortName || reg.name}
                onClick={() => onFilterApply("regulation", reg.id)}
                isBlurred={blurActive && hoveredId !== reg.id}
                onEnter={handleEnter}
                onLeave={handleLeave}
              />
            </li>
          ))}

          {/* Upcoming regulations (disabled, participate in blur effect) */}
          {UPCOMING_REGULATIONS.map((reg) => (
            <li
              key={reg.shortName}
              className={cn(
                "flex items-center gap-2 transition-all duration-200",
                blurActive && "opacity-30 blur-[1.5px]"
              )}
            >
              <span className="cursor-default text-lg font-semibold text-foreground/25">
                {reg.shortName}
              </span>
              <Badge
                variant="outline"
                className="border-border/50 px-1.5 py-0 text-[10px] text-muted-foreground/50"
              >
                Upcoming
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Taxonomy link with delayed sibling-blur hover effect
// ---------------------------------------------------------------------------

interface TaxonomyLinkProps {
  id: string;
  label: string;
  onClick: () => void;
  isBlurred: boolean;
  onEnter: (id: string) => void;
  onLeave: () => void;
}

function TaxonomyLink({
  id,
  label,
  onClick,
  isBlurred,
  onEnter,
  onLeave,
}: TaxonomyLinkProps) {
  return (
    <button
      className={cn(
        "cursor-pointer text-left text-lg font-semibold text-foreground/80 hover:text-primary",
        "transition-all duration-200",
        isBlurred && "opacity-30 blur-[1.5px]"
      )}
      onClick={onClick}
      onMouseEnter={() => onEnter(id)}
      onMouseLeave={onLeave}
    >
      {label}
    </button>
  );
}
