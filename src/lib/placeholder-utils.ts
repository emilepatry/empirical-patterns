// ==========================================================================
// Generative placeholder utilities
// Deterministic hash-based color and transform generation.
// Adapted from: resources/fallback-avatar/utils.ts (Rauno Freiberg)
// ==========================================================================

/** Deterministic hash from a string (djb2-style) */
export function hash(name: string): number {
  let h = 0;
  for (let i = 0; i < name.length; i++) {
    const character = name.charCodeAt(i);
    h = (h << 5) - h + character;
    h = h & h; // Convert to 32-bit integer
  }
  return Math.abs(h);
}

/** Extract a digit at position `ntn` from a number */
export function getDigit(number: number, ntn: number): number {
  return Math.floor((number / Math.pow(10, ntn)) % 10);
}

/**
 * Map a number to a bounded range, optionally negating based on digit parity.
 * This creates visual variety from a single seed number.
 */
export function getUnit(
  number: number,
  range: number,
  index?: number
): number {
  const value = number % range;
  if (index && getDigit(number, index) % 2 === 0) {
    return -value;
  }
  return value;
}

/** Pick a color from a palette using a number as index */
export function getRandomColor(
  number: number,
  colors: string[],
  range: number
): string {
  return colors[number % range];
}

/** Color palette for generative placeholders (dark-theme friendly) */
export const PLACEHOLDER_COLORS = [
  "#7C3AED", // violet-600
  "#2563EB", // blue-600
  "#0891B2", // cyan-600
  "#059669", // emerald-600
  "#D97706", // amber-600
  "#DC2626", // red-600
];

export interface ShapeProperties {
  color: string;
  translateX: number;
  translateY: number;
  scale: number;
  rotate: number;
}

/**
 * Generate deterministic shape properties from a seed string.
 * Returns an array of 3 shape configs (background + 2 overlays).
 */
export function generateShapeProperties(
  seed: string,
  colors: string[] = PLACEHOLDER_COLORS
): ShapeProperties[] {
  const numFromSeed = hash(seed);
  const range = colors.length;
  const baseSize = 80; // reference size for transforms

  return Array.from({ length: 3 }, (_, i) => ({
    color: getRandomColor(numFromSeed + i, colors, range),
    translateX: getUnit(numFromSeed * (i + 1), baseSize / 10, 1),
    translateY: getUnit(numFromSeed * (i + 1), baseSize / 10, 2),
    scale: 1.2 + getUnit(numFromSeed * (i + 1), baseSize / 20) / 10,
    rotate: getUnit(numFromSeed * (i + 1), 360, 1),
  }));
}
