"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Menu } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { GlobalCommandSearch } from "@/components/global-command-search";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useState } from "react";
import type { Flow, Pattern, Property, Regulation } from "@/lib/types";

const NAV_ITEMS = [
  { label: "Browse", href: "/browse" },
  { label: "Flows", href: "/flows" },
  { label: "Regulations", href: "/regulations" },
  { label: "Properties", href: "/properties" },
  { label: "Methods", href: "/methods" },
  { label: "About", href: "/about" },
] as const;

interface SiteHeaderProps {
  flows?: Flow[];
  patterns?: Pattern[];
  properties?: Property[];
  regulations?: Regulation[];
}

export function SiteHeader({
  flows = [],
  patterns = [],
  properties = [],
  regulations = [],
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Shield className="h-6 w-6 text-primary" aria-hidden="true" />
          <span className="text-lg font-semibold tracking-tight">
            Empirical Patterns
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                item.href === "/browse" && "font-semibold",
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "text-foreground"
                  : item.href === "/browse"
                    ? "text-primary"
                    : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}

          {/* Global search trigger */}
          <GlobalCommandSearch
            flows={flows}
            patterns={patterns}
            properties={properties}
            regulations={regulations}
          />

          <div className="ml-1">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile nav */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
                    pathname === "/" ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  Home
                </Link>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
                      item.href === "/browse" && "font-semibold",
                      pathname === item.href || pathname.startsWith(item.href + "/")
                        ? "text-foreground"
                        : item.href === "/browse"
                          ? "text-primary"
                          : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
