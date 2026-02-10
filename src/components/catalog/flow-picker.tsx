"use client";

import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { Flow, FlowCategory } from "@/lib/types";
import { useState } from "react";

interface FlowPickerProps {
  flowGroups: Array<{ category: FlowCategory; flows: Flow[] }>;
  selectedFlowId: string | null;
  onSelect: (flowId: string | null) => void;
  locked?: boolean;
}

export function FlowPicker({
  flowGroups,
  selectedFlowId,
  onSelect,
  locked = false,
}: FlowPickerProps) {
  const [open, setOpen] = useState(false);

  const selectedFlow = selectedFlowId
    ? flowGroups
        .flatMap((g) => g.flows)
        .find((f) => f.id === selectedFlowId)
    : null;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={locked}
          className={cn(
            "w-full justify-between text-left font-normal",
            !selectedFlow && "text-muted-foreground"
          )}
        >
          <span className="truncate">
            {selectedFlow ? selectedFlow.name : "Select a flow"}
          </span>
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
        <ScrollArea className="max-h-80">
          <div className="p-1">
            {/* Clear selection */}
            <button
              className={cn(
                "flex w-full items-center rounded-sm px-3 py-2 text-sm transition-colors hover:bg-accent",
                !selectedFlowId && "bg-accent"
              )}
              onClick={() => {
                onSelect(null);
                setOpen(false);
              }}
            >
              <span className="text-muted-foreground">All flows</span>
            </button>

            {flowGroups.map(({ category, flows }) => (
              <div key={category.id}>
                <div className="px-3 py-2 text-xs font-medium text-muted-foreground">
                  {category.name}
                </div>
                {flows.map((flow) => (
                  <button
                    key={flow.id}
                    className={cn(
                      "flex w-full flex-col items-start rounded-sm px-3 py-2 text-sm transition-colors hover:bg-accent",
                      selectedFlowId === flow.id && "bg-accent"
                    )}
                    onClick={() => {
                      onSelect(flow.id);
                      setOpen(false);
                    }}
                  >
                    <span className="font-medium">{flow.name}</span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">
                      {flow.definition}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
