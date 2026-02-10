# UI Code Snippets

Reusable CSS techniques, React components, and workflow patterns for building polished interfaces.

---

## Quick Lookup

| Pattern | Use When |
|---------|----------|
| Grid stacking | Overlapping elements that also need transform animations |
| Natural stacking order | Layering elements without z-index hacks |
| Aesthetic focus rings | Styling keyboard focus indicators on links/buttons |
| Intersection detection | Detecting overlap between two DOM elements |
| Grid lines | Drawing customizable dashed borders for debug/design |
| Blur fade | Fading out edges of scrollable or overflowing containers |
| Gesture hints | Showing drag/press gesture hints in prototypes |
| Transition end | Running code after a CSS transition completes |
| Generative avatars | Creating unique fallback avatars from a string (name, URL, etc.) |

---

## Grid stacking

**Use when:** You need two or more elements centered on top of each other AND you want to animate `transform` independently (e.g. scale on hover).

**Why not absolute positioning?** Absolute + `translate(-50%, -50%)` locks up your `transform` property, forcing compound transforms like `translate(-50%, -50%) scale(0.96)`.

```css
.root {
  display: grid;
  place-items: center;
}

.root > * {
  grid-area: 1 / 1;
}
```

Now `transform` is free for animation:

```css
.item:hover {
  transform: scale(0.96);
}
```

---

## Natural stacking order

**Use when:** You're reaching for `z-index` to layer elements.

**Principle:** Rearrange your HTML markup so later elements naturally stack on top of earlier ones. Manual `z-index` is a last resort—reordering markup is almost always cleaner.

---

## Aesthetic focus rings

**Use when:** Styling `:focus-visible` outlines on links or elements without a background color.

```css
.link {
  border-radius: 2px;
  outline: 2px solid orange;
  outline-offset: 2px;
}
```

Applied globally, this creates a consistent keyboard navigation feel across the interface.

---

## Intersection detection

**Use when:** You need to check if two DOM elements are overlapping (e.g. freeform canvas collision, scroll-based blur triggers).

```typescript
export function areIntersecting(
  el1: HTMLElement,
  el2: HTMLElement,
  padding = 0
): boolean {
  const rect1 = el1.getBoundingClientRect();
  const rect2 = el2.getBoundingClientRect();

  return !(
    rect1.right + padding < rect2.left ||
    rect1.left - padding > rect2.right ||
    rect1.bottom + padding < rect2.top ||
    rect1.top - padding > rect2.bottom
  );
}
```

**Parameters:**
- `el1`, `el2` — The two elements to test
- `padding` — Expand or shrink the detection zone (default `0`)

---

## Grid lines

**Use when:** You need customizable dashed borders where CSS `border-style: dashed` doesn't give enough control over dash spacing.

**Technique:** Draw borders with `linear-gradient` to control dash size via a CSS variable.

### CSS

```css
.gridLine {
  --color: var(--color-orange);
  --size: 8px;
}

.gridLine[data-direction="horizontal"] {
  width: 100%;
  height: 1px;
  background: linear-gradient(
    to right,
    var(--color),
    var(--color) 50%,
    transparent 0,
    transparent
  );
  background-size: var(--size) 1px;
}

/* Vertical variant: swap axis */
.gridLine[data-direction="vertical"] {
  width: 1px;
  height: 100%;
  background: linear-gradient(
    to bottom,
    var(--color),
    var(--color) 50%,
    transparent 0,
    transparent
  );
  background-size: 1px var(--size);
}
```

### React component

```tsx
import { CSSProperties } from "react";
import styles from "./grid-line.module.css";

export function GridLine({
  direction,
  color,
  className,
  size = 8,
}: {
  direction: "horizontal" | "vertical";
  className?: string;
  color?: string;
  size?: number;
}) {
  return (
    <div
      data-slot="grid-line"
      data-direction={direction}
      className={`${styles.gridLine} ${className}`}
      style={
        {
          "--color": color,
          ...(size && { "--size": `${size}px` }),
        } as CSSProperties
      }
    />
  );
}
```

### Usage

```tsx
<div aria-hidden className="relative w-[200px] h-[120px]">
  <GridLine direction="vertical" className="absolute bottom-0 left-0" />
  <GridLine direction="horizontal" className="absolute bottom-0 left-0" />
  <GridLine direction="vertical" className="absolute top-0 right-0" />
  <GridLine direction="horizontal" className="absolute top-0 right-0" />
</div>
```

---

## Blur fade

**Use when:** You want to fade out the edges of a container (scrollable areas, overflowing content). Works on all four sides.

**Dependencies:** `class-variance-authority` (for `cx`), CSS module for masking logic.

### React component

```tsx
import * as React from "react";
import { cx } from "class-variance-authority";
import styles from "./fade.module.css";

export function Fade({
  stop,
  blur,
  side = "top",
  className,
  background,
  style,
  ref,
  debug,
}: {
  stop?: string;
  blur?: string;
  side: "top" | "bottom" | "left" | "right";
  className?: string;
  background: string;
  debug?: boolean;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div
      ref={ref}
      aria-hidden
      data-fade
      className={cx(styles.root, className)}
      data-side={side}
      style={
        {
          "--stop": stop,
          "--blur": blur,
          "--background": background,
          ...(debug && {
            outline: "2px solid var(--color-orange)",
          }),
          ...style,
        } as React.CSSProperties
      }
    />
  );
}
```

### Usage

```tsx
<Fade
  background="var(--color-demo-bg)"
  className="w-full h-full"
  side="right"
  blur="6px"
  stop="25%"
/>
```

---

## Gesture hints

**Use when:** You need to show users what gesture to perform in a prototype (drag direction, press).

**Dependencies:** `motion/react` (Framer Motion), `class-variance-authority`, `next-themes`.

### API

```tsx
<Gesture.Drag y="down" />
<Gesture.Press />
<Gesture.Drag x={32} y={-16} />  {/* diagonal */}
```

### Component

```tsx
import { cx } from "class-variance-authority";
import { motion } from "motion/react";
import { useTheme } from "next-themes";

function Drag({
  x,
  y,
  play = true,
  className,
  size = 40,
}: {
  y?: "up" | "down" | number;
  x?: "left" | "right" | number;
  size?: number;
  play?: boolean;
  className?: string;
}) {
  const { resolvedTheme: theme } = useTheme();

  function getX() {
    if (typeof x === "number") return x;
    if (x === "left") return -32;
    if (x === "right") return 32;
    return 0;
  }

  function getY() {
    if (typeof y === "number") return y;
    if (y === "up") return -32;
    if (y === "down") return 32;
    return 0;
  }

  const x_ = getX();
  const y_ = getY();

  return (
    <motion.div
      key={String(theme)}
      animate={{ opacity: play ? 1 : 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className={cx(
        "absolute rounded-full pointer-events-none select-none",
        className
      )}
    >
      <motion.div
        animate={{
          ...(y !== undefined && { y: [0, 0, y_, 0] }),
          ...(x !== undefined && { x: [0, 0, x_, 0] }),
          scale: [1, 0.9, 1],
          background: [
            "var(--color-gray-a5)",
            "var(--color-gray-a8)",
            "var(--color-gray-a5)",
          ],
        }}
        transition={{
          repeat: Number.POSITIVE_INFINITY,
          repeatDelay: 1.4,
          ease: "easeInOut",
          duration: 1.2,
        }}
        className="rounded-full"
        style={{ width: size, height: size }}
      />
    </motion.div>
  );
}

function Press({
  play = true,
  className,
}: {
  play?: boolean;
  className?: string;
}) {
  const { resolvedTheme: theme } = useTheme();

  return (
    <motion.div
      key={String(theme)}
      animate={{ opacity: play ? 1 : 0 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className={cx(
        "absolute rounded-full pointer-events-none select-none",
        className
      )}
    >
      <motion.div
        animate={{
          scale: [1, 0.85, 1],
          background: [
            "var(--color-gray-a5)",
            "var(--color-gray-a8)",
            "var(--color-gray-a5)",
          ],
        }}
        transition={{
          repeat: Infinity,
          repeatDelay: 1.4,
          ease: "easeInOut",
          duration: 1.2,
        }}
        className="w-10 h-10 bg-gray-a5 rounded-full"
      />
    </motion.div>
  );
}

export const Gesture = Object.assign({}, { Drag, Press });
```

---

## Transition end

**Use when:** You need to run code after a CSS transition finishes (e.g. scroll to a target after a sidebar closes).

**Key technique:** Use `{ once: true }` so the listener auto-cleans up after firing.

```typescript
function navigate(target: HTMLElement) {
  sidebarRef.current.addEventListener(
    "transitionend",
    () => target.scrollIntoView(),
    { once: true }
  );
  closeSidebar();
}
```

**Related event:** `animationend` works the same way for CSS `@keyframes` animations.

---

## Generative avatars

**Use when:** You need a unique, deterministic fallback avatar generated from a string (user name, URL, email).

**How it works:** Hashes the input string to produce a unique gradient from a color palette. Same string always produces the same avatar.

**Dependencies:** `@radix-ui/react-avatar`, `class-variance-authority`, utility functions (`hash`, `getRandomColor`, `getUnit`).

### Usage

```tsx
<Avatar.Fallback size={60}>Rauno Freiberg</Avatar.Fallback>
```

### Color customization

```typescript
// Swap the palette for different visual styles
const colors = ["#F6C750", "#E63525", "#050D4C", "#D4EBEE", "#74B06F"];
```

### Gradient generation logic

```typescript
export function generateColors(name: string, colors: string[]) {
  const numFromName = hash(name);
  const range = colors && colors.length;

  return Array.from({ length: 3 }, (_, i) => ({
    color: getRandomColor(numFromName + i, colors, range),
    translateX: getUnit(numFromName * (i + 1), DEFAULT_SIZE / 10, 1),
    translateY: getUnit(numFromName * (i + 1), DEFAULT_SIZE / 10, 2),
    scale: 1.2 + getUnit(numFromName * (i + 1), DEFAULT_SIZE / 20) / 10,
    rotate: getUnit(numFromName * (i + 1), 360, 1),
  }));
}
```

### Full component

```tsx
import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cx } from "class-variance-authority";
import { getRandomColor, getUnit, hash } from "./utils";
import styles from "./avatar.module.css";

const DEFAULT_SIZE = 40;
const DEFAULT_FALLBACK_DELAY_MS = 500;

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  size?: number;
  fallbackDelayMs?: number;
}

export const AvatarImpl = React.forwardRef<HTMLDivElement, AvatarProps>(
  function Avatar(
    {
      children,
      src,
      alt,
      size = DEFAULT_SIZE,
      fallbackDelayMs = DEFAULT_FALLBACK_DELAY_MS,
      className,
      style,
      ...rest
    },
    ref
  ) {
    return (
      <AvatarPrimitive.Root
        ref={ref}
        className={cx(styles.root, className)}
        style={{ ...style, ["--size" as string]: `${size}px` }}
        {...rest}
      >
        <AvatarPrimitive.Image asChild={!!children} src={src} alt={alt}>
          {children}
        </AvatarPrimitive.Image>
        <AvatarPrimitive.Fallback asChild delayMs={fallbackDelayMs}>
          <Fallback>{alt}</Fallback>
        </AvatarPrimitive.Fallback>
      </AvatarPrimitive.Root>
    );
  }
);

const colors = ["#F6C750", "#E63525", "#050D4C", "#D4EBEE"];

function Fallback({
  children,
  size = DEFAULT_SIZE,
}: {
  children: string;
  size?: number;
  className?: string;
}) {
  const titleId = React.useId();
  const properties = generateColors(children, colors);
  const maskId = React.useId();
  const filterId = React.useId();

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      role="img"
      aria-describedby={titleId}
      width={size}
      height={size}
    >
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={size}
        height={size}
      >
        <rect width={size} height={size} rx={size * 2} fill="#FFFFFF" />
      </mask>
      <g mask={`url(#${maskId})`}>
        <rect width={size} height={size} fill={properties[0].color} />
        <path
          filter={`url(#${filterId})`}
          d="M32.414 59.35L50.376 70.5H72.5v-71H33.728L26.5 13.381l19.057 27.08L32.414 59.35z"
          fill={properties[1].color}
          transform={`
            translate(${properties[1].translateX} ${properties[1].translateY})
            rotate(${properties[1].rotate} ${size / 2} ${size / 2})
            scale(${properties[1].scale})
          `}
        />
        <path
          filter={`url(#${filterId})`}
          style={{ mixBlendMode: "overlay" }}
          d="M22.216 24L0 46.75l14.108 38.129L78 86l-3.081-59.276-22.378 4.005 12.972 20.186-23.35 27.395L22.215 24z"
          fill={properties[2].color}
          transform={`
            translate(${properties[2].translateX} ${properties[2].translateY})
            rotate(${properties[2].rotate} ${size / 2} ${size / 2})
            scale(${properties[2].scale})
          `}
        />
      </g>
      <defs>
        <filter
          id={filterId}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation={7} result="effect1_foregroundBlur" />
        </filter>
      </defs>
    </svg>
  );
}

export const Avatar = Object.assign(AvatarImpl, { Fallback });
```
