import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PsychScoreProps {
  score: number;
  size?: "sm" | "md";
}

export function PsychScore({ score, size = "sm" }: PsychScoreProps) {
  const clampedScore = Math.max(0, Math.min(10, score));

  const getScoreColor = (s: number) => {
    if (s >= 8) return "text-green-600 dark:text-green-400";
    if (s >= 5) return "text-amber-600 dark:text-amber-400";
    return "text-red-600 dark:text-red-400";
  };

  const getScoreLabel = (s: number) => {
    if (s >= 8) return "High";
    if (s >= 5) return "Moderate";
    return "Low";
  };

  const barWidth = `${(clampedScore / 10) * 100}%`;
  const barColor =
    clampedScore >= 8
      ? "bg-green-500 dark:bg-green-400"
      : clampedScore >= 5
        ? "bg-amber-500 dark:bg-amber-400"
        : "bg-red-500 dark:bg-red-400";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={`flex items-center gap-2 ${size === "sm" ? "text-xs" : "text-sm"}`}
        >
          <span className={`font-medium ${getScoreColor(clampedScore)}`}>
            {clampedScore}/10
          </span>
          <div
            className={`overflow-hidden rounded-full bg-muted ${size === "sm" ? "h-1.5 w-12" : "h-2 w-20"}`}
          >
            <div
              className={`h-full rounded-full transition-all ${barColor}`}
              style={{ width: barWidth }}
            />
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>
          Psych score: {clampedScore}/10 ({getScoreLabel(clampedScore)})
        </p>
        <p className="text-xs text-muted-foreground">
          Net motivation minus friction
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
