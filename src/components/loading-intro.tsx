"use client";

import React from "react";
import { StaggeringText } from "@/components/staggering-text";

const STORAGE_KEY = "seen-intro";
const EXIT_DURATION = 1500;

export function LoadingIntro() {
  const [show, setShow] = React.useState(false);
  const [phase, setPhase] = React.useState<
    "stagger" | "hold" | "exit" | "done"
  >("stagger");

  // Check reduced-motion preference and sessionStorage on mount
  React.useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // sessionStorage unavailable (e.g. private browsing) — skip intro
      return;
    }

    setShow(true);
  }, []);

  // When phase transitions to "hold", wait then move to "exit"
  React.useEffect(() => {
    if (phase !== "hold") return;
    const timer = setTimeout(() => {
      setPhase("exit");
    }, 1600);
    return () => clearTimeout(timer);
  }, [phase]);

  function handleAnimationComplete() {
    if (phase === "stagger") {
      setPhase("hold");
    } else if (phase === "exit") {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
      setPhase("done");
      setShow(false);
    }
  }

  if (!show || phase === "done") return null;

  const isExiting = phase === "exit";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      style={{
        transition: isExiting
          ? `opacity ${EXIT_DURATION}ms ease-in-out`
          : undefined,
        opacity: isExiting ? 0 : 1,
      }}
      aria-hidden="true"
    >
      <StaggeringText
        hover={isExiting}
        animateInitial
        onAnimationComplete={handleAnimationComplete}
      >
        Privacy UI patterns
      </StaggeringText>
    </div>
  );
}
