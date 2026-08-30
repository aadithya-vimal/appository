"use client";

import React, { useState } from "react";
import { WarehouseHeader } from "@/components/warehouse/WarehouseHeader";
import { ThemeBrowserSidebar } from "@/components/warehouse/ThemeBrowserSidebar";
import { PreviewViewport } from "@/components/warehouse/PreviewViewport";
import { getThemeBySlug, getAllTaxonomyThemes } from "@/data/themes";

export default function ThemeWarehousePage() {
  const [activeSlug, setActiveSlug] = useState<string>("glassmorphism");

  const canonicalTheme = getThemeBySlug(activeSlug) || getThemeBySlug("glassmorphism")!;
  const taxonomyThemes = getAllTaxonomyThemes();

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC] font-sans transition-colors duration-200">
      {/* Clean Flat Header with Dark/Light Toggle */}
      <WarehouseHeader />

      {/* Main Workspace: Sidebar Browser + Central Live Viewport */}
      <div className="flex-1 flex overflow-hidden">
        <ThemeBrowserSidebar
          themes={taxonomyThemes}
          activeSlug={activeSlug}
          onSelectTheme={(slug) => setActiveSlug(slug)}
        />
        <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          <PreviewViewport theme={canonicalTheme} />
        </main>
      </div>
    </div>
  );
}
