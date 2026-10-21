"use client";

import React, { useState } from "react";
import { WarehouseHeader } from "@/components/warehouse/WarehouseHeader";
import { ThemeBrowserSidebar } from "@/components/warehouse/ThemeBrowserSidebar";
import { PreviewViewport } from "@/components/warehouse/PreviewViewport";
import { getThemeBySlug, getAllTaxonomyThemes } from "@/data/themes";

const DEFAULT_SLUG = "glassmorphism";

export default function ThemeWarehousePage() {
  const [activeSlug, setActiveSlug] = useState(DEFAULT_SLUG);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const theme = getThemeBySlug(activeSlug) ?? getThemeBySlug(DEFAULT_SLUG)!;
  const taxonomyThemes = getAllTaxonomyThemes();

  return (
    <div className="flex flex-col h-[100dvh] overflow-hidden bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC]">
      <WarehouseHeader onToggleSidebar={() => setSidebarOpen((v) => !v)} />
      <div className="flex-1 flex overflow-hidden">
        <ThemeBrowserSidebar
          themes={taxonomyThemes}
          activeSlug={activeSlug}
          onSelectTheme={(slug) => {
            setActiveSlug(slug);
            setSidebarOpen(false);
          }}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          <PreviewViewport theme={theme} />
        </main>
      </div>
    </div>
  );
}
