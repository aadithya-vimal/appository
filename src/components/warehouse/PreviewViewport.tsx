"use client";

import React, { useState } from "react";
import { CanonicalTheme } from "@/types/theme";
import { ThemeRenderer } from "@/components/themes/ThemeRenderer";
import { CodeViewer } from "./CodeViewer";
import { AIRecipeViewer } from "./AIRecipeViewer";
import { ThemeMetadataPanel } from "./ThemeMetadataPanel";
import {
  ArrowUpRight,
  Code,
  Sparkles,
  Eye,
  Monitor,
  Tablet,
  Smartphone,
  Info,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

interface PreviewViewportProps {
  theme: CanonicalTheme;
}

export const PreviewViewport: React.FC<PreviewViewportProps> = ({ theme }) => {
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "recipe">("preview");
  const [deviceMode, setDeviceMode] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [showMetadata, setShowMetadata] = useState(true);

  const getViewportWidthClass = () => {
    switch (deviceMode) {
      case "mobile":
        return "max-w-[390px] h-[820px] my-6 border-4 border-gray-800 rounded-lg bg-[#070a12] shadow-none";
      case "tablet":
        return "max-w-[768px] h-[920px] my-6 border-4 border-gray-800 rounded-lg bg-[#070a12] shadow-none";
      default:
        return "w-full h-full";
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC] text-left font-sans transition-colors duration-200">
      {/* Central Viewport Header Toolbar */}
      <div className="h-16 px-4 sm:px-6 bg-white dark:bg-[#0D1117] border-b border-gray-200 dark:border-[#30363D] flex items-center justify-between gap-3 flex-shrink-0 z-20 select-none transition-colors duration-200">
        {/* Left: Selected Theme Title */}
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-gray-900 dark:text-[#F0F6FC] tracking-tight truncate">
            {theme.name}
          </h1>
          <span className="hidden sm:inline-block text-xs font-medium px-2.5 py-0.5 bg-gray-100 dark:bg-[#21262D] text-gray-600 dark:text-[#8B949E] rounded-md flex-shrink-0">
            {theme.category}
          </span>
        </div>

        {/* Center: View Switcher (Live / Code / AI Recipe) */}
        <div className="inline-flex p-1 bg-gray-100 dark:bg-[#161B22] rounded-md border border-transparent dark:border-[#30363D]">
          <button
            onClick={() => setActiveTab("preview")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 ${
              activeTab === "preview"
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Live Theme</span>
          </button>

          <button
            onClick={() => setActiveTab("code")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 ${
              activeTab === "code"
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Code</span>
          </button>

          <button
            onClick={() => setActiveTab("recipe")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-all flex items-center gap-1.5 ${
              activeTab === "recipe"
                ? "bg-blue-500 text-white shadow-sm"
                : "text-gray-600 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Recipe</span>
          </button>
        </div>

        {/* Right: Device Switcher & Open ↗ Action */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          {/* Responsive Device Toggles (only when previewing) */}
          {activeTab === "preview" && (
            <div className="hidden lg:flex items-center p-1 bg-gray-100 dark:bg-[#161B22] rounded-md border border-transparent dark:border-[#30363D]">
              <button
                onClick={() => setDeviceMode("desktop")}
                title="Desktop View"
                className={`p-1.5 rounded-md transition-colors ${
                  deviceMode === "desktop"
                    ? "bg-white dark:bg-[#21262D] text-blue-600 dark:text-blue-400 font-semibold shadow-sm"
                    : "text-gray-500 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
                }`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeviceMode("tablet")}
                title="Tablet View (768px)"
                className={`p-1.5 rounded-md transition-colors ${
                  deviceMode === "tablet"
                    ? "bg-white dark:bg-[#21262D] text-blue-600 dark:text-blue-400 font-semibold shadow-sm"
                    : "text-gray-500 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
                }`}
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDeviceMode("mobile")}
                title="Mobile View (390px)"
                className={`p-1.5 rounded-md transition-colors ${
                  deviceMode === "mobile"
                    ? "bg-white dark:bg-[#21262D] text-blue-600 dark:text-blue-400 font-semibold shadow-sm"
                    : "text-gray-500 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
                }`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Toggle Metadata Specs Button */}
          <button
            onClick={() => setShowMetadata(!showMetadata)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors hidden sm:flex items-center gap-1.5 ${
              showMetadata
                ? "bg-gray-200 dark:bg-[#21262D] text-gray-900 dark:text-[#F0F6FC]"
                : "bg-gray-100 dark:bg-[#161B22] text-gray-600 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
            }`}
            title="Toggle Specs"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Specs</span>
            {showMetadata ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          </button>

          {/* Open ↗ Action Button */}
          <a
            href={`/${theme.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-md flex items-center gap-1.5 transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
          >
            <span>Open</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 overflow-hidden relative flex flex-col">
        {/* Strict container isolation to prevent any embedded theme orb bleed */}
        <div className="flex-1 overflow-auto flex justify-center bg-[#F6F8FA] dark:bg-[#010409] relative isolate">
          {activeTab === "preview" && (
            <div
              className={`transition-all duration-200 overflow-y-auto overflow-x-hidden relative isolate ${getViewportWidthClass()}`}
            >
              {/* Canonical implementation rendered directly */}
              <ThemeRenderer theme={theme} isStandalone={false} viewportMode={deviceMode} />
            </div>
          )}

          {activeTab === "code" && (
            <div className="w-full h-full p-4 sm:p-6 bg-white dark:bg-[#0D1117]">
              <CodeViewer files={theme.codeFiles} />
            </div>
          )}

          {activeTab === "recipe" && (
            <div className="w-full h-full p-4 sm:p-6 bg-white dark:bg-[#0D1117]">
              <AIRecipeViewer recipe={theme.aiRecipe} themeName={theme.name} />
            </div>
          )}
        </div>

        {/* Collapsible Bottom Theme Metadata Panel */}
        {showMetadata && (
          <div className="flex-shrink-0 max-h-64 overflow-y-auto border-t border-gray-200 dark:border-[#30363D] bg-white dark:bg-[#0D1117] relative z-20">
            <ThemeMetadataPanel theme={theme} />
          </div>
        )}
      </div>
    </div>
  );
};
