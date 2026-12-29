"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";
import { siteConfig } from "@/site.config";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme={siteConfig.theme.defaultMode} enableSystem themes={["light", "dark"]}>
      {children}
    </NextThemesProvider>
  );
}
