"use client";

import { useId } from "react";
import { generateShapeProperties, PLACEHOLDER_COLORS } from "@/lib/placeholder-utils";
import { cn } from "@/lib/utils";

interface ExamplePlaceholderProps {
  /** Unique seed string (e.g. example ID) — deterministic visual output */
  seed: string;
  className?: string;
}

/**
 * Renders a deterministic generative SVG visual from a seed string.
 * Each unique seed produces a unique abstract composition of blurred,
 * rotated, overlapping shapes. Same seed always = same visual.
 *
 * Adapted from resources/fallback-avatar (Rauno Freiberg / Devouring Details).
 */
export function ExamplePlaceholder({ seed, className }: ExamplePlaceholderProps) {
  const filterId = useId();
  const properties = generateShapeProperties(seed, PLACEHOLDER_COLORS);

  const w = 400;
  const h = 300;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      role="img"
      aria-label={`Placeholder visual for ${seed}`}
      className={cn("h-full w-full", className)}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Background fill */}
      <rect width={w} height={h} fill={properties[0].color} />

      {/* Shape 1: Angular path with blur */}
      <path
        filter={`url(#${filterId})`}
        d="M32.414 59.35L50.376 70.5H72.5v-71H33.728L26.5 13.381l19.057 27.08L32.414 59.35z"
        fill={properties[1].color}
        transform={`
          translate(${properties[1].translateX + w * 0.2} ${properties[1].translateY + h * 0.1})
          rotate(${properties[1].rotate} ${w / 2} ${h / 2})
          scale(${properties[1].scale * 3})
        `}
      />

      {/* Shape 2: Complex path with blur + overlay blend */}
      <path
        filter={`url(#${filterId})`}
        style={{ mixBlendMode: "overlay" }}
        d="M22.216 24L0 46.75l14.108 38.129L78 86l-3.081-59.276-22.378 4.005 12.972 20.186-23.35 27.395L22.215 24z"
        fill={properties[2].color}
        transform={`
          translate(${properties[2].translateX + w * 0.3} ${properties[2].translateY + h * 0.15})
          rotate(${properties[2].rotate} ${w / 2} ${h / 2})
          scale(${properties[2].scale * 2.5})
        `}
      />

      {/* Gaussian blur filter */}
      <defs>
        <filter
          id={filterId}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation={20} result="effect1_foregroundBlur" />
        </filter>
      </defs>
    </svg>
  );
}
