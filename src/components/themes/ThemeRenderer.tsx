"use client";

import React from "react";
import { CanonicalTheme } from "@/types/theme";
import { getThemeComponent } from "./registry";
import { ViewportProvider, ViewportMode, useViewport } from "@/components/viewport/ViewportContext";
import { ThemeSpecInspector } from "@/components/warehouse/ThemeSpecInspector";
import { ThemeActionProvider } from "./shared/ThemeEcosystemSections";

export interface ThemeRendererProps {
  theme: CanonicalTheme;
  isStandalone?: boolean;
  viewportMode?: ViewportMode;
}

const ViewportStage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { viewportMode } = useViewport();
  return (
    <div
      data-viewport={viewportMode}
      className="theme-viewport-root w-full min-w-0 max-w-full overflow-x-clip"
    >
      {children}
    </div>
  );
};

export const ThemeRenderer: React.FC<ThemeRendererProps> = ({
  theme,
  isStandalone = false,
  viewportMode,
}) => {
  const Component = getThemeComponent(theme.slug);

  return (
    <ViewportProvider viewportMode={viewportMode}>
      <ThemeActionProvider slug={theme.slug}>
        <ViewportStage>
          {Component ? (
            <Component isStandalone={isStandalone} />
          ) : (
            <ThemeSpecInspector theme={theme} isStandalone={isStandalone} />
          )}
        </ViewportStage>
      </ThemeActionProvider>
    </ViewportProvider>
  );
};
