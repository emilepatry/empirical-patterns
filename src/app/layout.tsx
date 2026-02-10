import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  getFlows,
  getPatterns,
  getProperties,
  getRegulations,
} from "@/lib/data";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Empirical Patterns — Regulation-Adherent UI Catalog",
  description:
    "A curated catalog of empirically validated UI patterns that adhere to GDPR, CCPA, PIPEDA, LGPD, HIPAA, and other data privacy regulations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Static data for the global command search (resolved at build time)
  const flows = getFlows();
  const patterns = getPatterns();
  const properties = getProperties();
  const regulations = getRegulations();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <div className="min-h-screen bg-background">
              <SiteHeader
                flows={flows}
                patterns={patterns}
                properties={properties}
                regulations={regulations}
              />
              {children}
              <SiteFooter />
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
