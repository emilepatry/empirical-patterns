"use client";

import {
  Lightbulb,
  AlertTriangle,
  HelpCircle,
  BookOpen,
  ShieldCheck,
  Layers,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { Pattern } from "@/lib/types";

interface PatternDetailProps {
  pattern: Pattern | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PatternDetail({
  pattern,
  open,
  onOpenChange,
}: PatternDetailProps) {
  if (!pattern) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold tracking-tight">
            {pattern.name}
          </DialogTitle>
          <DialogDescription className="text-base leading-relaxed">
            {pattern.definitionLong || pattern.definition}
          </DialogDescription>
        </DialogHeader>

        {/* Use cases */}
        {pattern.useCases.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Layers
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                Use cases
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {pattern.useCases.map((uc) => (
                  <li key={uc} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                    {uc}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* Design guidance */}
        {pattern.designGuidance.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Lightbulb
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                Design guidance
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {pattern.designGuidance.map((g) => (
                  <li key={g} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* Pitfalls */}
        {pattern.pitfalls.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <AlertTriangle
                  className="h-4 w-4 text-destructive"
                  aria-hidden="true"
                />
                Pitfalls
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {pattern.pitfalls.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* Evaluative questions */}
        {pattern.evaluativeQuestions.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <HelpCircle
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                Evaluative questions
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {pattern.evaluativeQuestions.map((q) => (
                  <li key={q} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {/* Typical properties */}
        {pattern.typicalProperties.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <ShieldCheck
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                Typical privacy properties
              </div>
              <div className="flex flex-wrap gap-2">
                {pattern.typicalProperties.map((tp) => (
                  <Badge
                    key={tp.propertyId}
                    variant={
                      tp.strength === "Primary" ? "default" : "secondary"
                    }
                  >
                    {tp.propertyId}
                    <span className="ml-1 text-xs opacity-70">
                      ({tp.strength})
                    </span>
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Evidence sources */}
        {pattern.evidenceIds.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <BookOpen
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
                Evidence sources
              </div>
              <div className="flex flex-wrap gap-1.5">
                {pattern.evidenceIds.map((eId) => (
                  <Badge key={eId} variant="outline">
                    {eId}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}

        {/* GDPR expectations */}
        {pattern.gdprExpectations.length > 0 && (
          <>
            <Separator />
            <div className="space-y-2">
              <p className="text-sm font-medium">GDPR expectations</p>
              <div className="flex flex-wrap gap-1.5">
                {pattern.gdprExpectations.map((ge) => (
                  <Badge
                    key={ge.expectationId}
                    variant="outline"
                    className="text-[11px]"
                  >
                    {ge.expectationId.replace(/^GDPR-/, "")}
                    <span className="ml-1 opacity-70">({ge.strength})</span>
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
