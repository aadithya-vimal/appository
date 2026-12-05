"use client";

import React from "react";
import { CanonicalTheme } from "@/types/theme";
import { getThemeComponent } from "./registry";
import { ViewportProvider, ViewportMode } from "@/components/viewport/ViewportContext";
import { ThemeSpecInspector } from "@/components/warehouse/ThemeSpecInspector";
import { ThemeActionProvider } from "./shared/ThemeEcosystemSections";

export interface ThemeRendererProps {
  theme: CanonicalTheme;
  isStandalone?: boolean;
  viewportMode?: ViewportMode;
}

export const ThemeRenderer: React.FC<ThemeRendererProps> = ({
  theme,
  isStandalone = false,
  viewportMode,
}) => {
  const Component = getThemeComponent(theme.slug);

  return (
    <ViewportProvider viewportMode={viewportMode}>
      <ThemeActionProvider slug={theme.slug}>
        {Component ? (
          <Component isStandalone={isStandalone} />
        ) : (
          <ThemeSpecInspector theme={theme} isStandalone={isStandalone} />
        )}
      </ThemeActionProvider>
    </ViewportProvider>
  );
};
