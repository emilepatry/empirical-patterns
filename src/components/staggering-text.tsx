"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";

export function StaggeringText({
  children = "Privacy UI patterns",
  rotateX = 80,
  stagger = true,
  hover: controlledHover,
  animateInitial = false,
  className,
  onAnimationStart,
  onAnimationComplete,
}: {
  children?: string;
  rotateX?: number;
  stagger?: boolean;
  hover?: boolean;
  animateInitial?: boolean;
  className?: string;
  onAnimationStart?: () => void;
  onAnimationComplete?: () => void;
}) {
  const hover = controlledHover ?? false;
  const chunks = children.split("");

  const defaultClassName =
    "text-[2.441rem] sm:text-[3rem] font-semibold tracking-tight [&>span]:inline-block";
  const resolvedClassName = className ?? defaultClassName;

  const target = {
    rotateX,
    y: -16,
    filter: "blur(4px)",
  };

  const transition = {
    type: "spring",
    stiffness: 250,
    damping: 30,
  } as const;

  return (
    <div className="w-fit grid-stack" aria-label={children}>
      <div className={resolvedClassName} aria-hidden>
        <AnimatePresence initial={animateInitial}>
          {chunks.map((letter, index) => {
            let delay = hover
              ? index * 0.05
              : (chunks.length - 1 - index) * 0.06;

            if (stagger === false) {
              delay = 0;
            }

            return (
              <motion.span
                className="inline-block"
                initial={
                  animateInitial
                    ? {
                        rotateX: target.rotateX,
                        y: target.y,
                        filter: target.filter,
                        opacity: 0,
                      }
                    : false
                }
                animate={{
                  rotateX: hover ? target.rotateX : 0,
                  y: hover ? target.y : 0,
                  filter: hover ? target.filter : "blur(0px)",
                  opacity: hover ? 0 : 1,
                }}
                key={index}
                style={{
                  ...(letter === " " && {
                    display: "inline",
                  }),
                }}
                onAnimationStart={() => {
                  if (index === 0) {
                    onAnimationStart?.();
                  }
                }}
                onAnimationComplete={() => {
                  if (index === chunks.length - 1) {
                    onAnimationComplete?.();
                  }
                }}
                transition={{
                  delay,
                  ...transition,
                }}
              >
                {letter}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </div>
      <div aria-hidden className={resolvedClassName}>
        <AnimatePresence initial={animateInitial}>
          {chunks.map((letter, index) => {
            let delay = hover
              ? 0.1 + index * 0.05
              : (chunks.length - 1 - index) * 0.05;

            if (stagger === false) {
              delay = 0;
            }

            return (
              <motion.span
                className="inline-block"
                initial={
                  animateInitial
                    ? {
                        rotateX: 270,
                        y: target.y * -1,
                        filter: target.filter,
                        opacity: 0,
                      }
                    : false
                }
                animate={{
                  rotateX: hover ? 360 : 270,
                  y: hover ? 0 : target.y * -1,
                  filter: hover ? "blur(0px)" : target.filter,
                  opacity: hover ? 1 : 0,
                }}
                key={index}
                style={{
                  ...(letter === " " && {
                    display: "inline",
                  }),
                }}
                transition={{
                  ...transition,
                  delay,
                }}
              >
                {letter}
              </motion.span>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
