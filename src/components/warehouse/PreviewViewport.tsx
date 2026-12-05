"use client";

import React, { useEffect, useState } from "react";
import { CanonicalTheme } from "@/types/theme";
import { ThemeRenderer } from "@/components/themes/ThemeRenderer";
import { CodeViewer } from "./CodeViewer";
import { AIRecipeViewer } from "./AIRecipeViewer";
import { ThemeMetadataPanel } from "./ThemeMetadataPanel";
import { ArrowUpRight, Monitor, Tablet, Smartphone, Info, ChevronUp, ChevronDown } from "lucide-react";

interface PreviewViewportProps {
  theme: CanonicalTheme;
}

type ViewTab = "preview" | "code" | "recipe";
type DeviceMode = "desktop" | "tablet" | "mobile";

const TABS: { id: ViewTab; label: string }[] = [
  { id: "preview", label: "Preview" },
  { id: "code", label: "Code" },
  { id: "recipe", label: "AI Recipe" },
];

export const PreviewViewport: React.FC<PreviewViewportProps> = ({ theme }) => {
  const [activeTab, setActiveTab] = useState<ViewTab>("preview");
  const [deviceMode, setDeviceMode] = useState<DeviceMode>("desktop");
  const [showSpecs, setShowSpecs] = useState(false);

  // Default the preview to mobile width on small screens so themes
  // rendering through useViewport() get their responsive layout.
  useEffect(() => {
    if (window.matchMedia("(max-width: 639px)").matches) {
      setDeviceMode("mobile");
    }
  }, []);

  const stageClass =
    deviceMode === "mobile"
      ? "w-full max-w-[390px] h-[780px] my-3 sm:my-4 border border-gray-800 rounded-lg overflow-hidden"
      : deviceMode === "tablet"
      ? "w-full max-w-[768px] h-[900px] my-3 sm:my-4 border border-gray-800 rounded-lg overflow-hidden"
      : "w-full h-full";

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC]">
      <div className="px-3 sm:px-4 py-2 sm:h-12 sm:py-0 bg-white dark:bg-[#0D1117] border-b border-gray-200 dark:border-[#30363D] flex flex-wrap sm:flex-nowrap items-center gap-x-3 gap-y-2 flex-shrink-0 select-none">
        <div className="flex items-baseline gap-2.5 min-w-0 flex-1 sm:flex-none order-1">
          <h1 className="text-sm font-semibold text-gray-900 dark:text-[#F0F6FC] truncate">
            {theme.name}
          </h1>
          <span className="hidden lg:inline text-[11px] text-gray-400 dark:text-gray-500 truncate flex-shrink-0">
            {theme.category}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0 ml-auto sm:ml-0 order-2 sm:order-3">
          {activeTab === "preview" && (
            <div className="hidden sm:flex items-center gap-0.5 mr-0.5">
              {(
                [
                  ["desktop", Monitor, "Desktop"],
                  ["tablet", Tablet, "Tablet"],
                  ["mobile", Smartphone, "Mobile"],
                ] as const
              ).map(([mode, Icon, label]) => (
                <button
                  key={mode}
                  onClick={() => setDeviceMode(mode)}
                  title={label}
                  className={`p-1.5 rounded-md transition-colors ${
                    deviceMode === mode
                      ? "bg-gray-100 dark:bg-[#21262D] text-gray-900 dark:text-[#F0F6FC]"
                      : "text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-[#C9D1D9]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          )}

          <button
            onClick={() => setShowSpecs(!showSpecs)}
            className="px-2 py-1 text-xs text-gray-500 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC] rounded-md hover:bg-gray-100 dark:hover:bg-[#161B22] transition-colors flex items-center gap-1"
            title="Theme specs"
          >
            <Info className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Specs</span>
            {showSpecs ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
          </button>

          <a
            href={`/${theme.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-[#C9D1D9] border border-gray-200 dark:border-[#30363D] rounded-md hover:bg-gray-50 dark:hover:bg-[#161B22] transition-colors flex items-center gap-1"
          >
            <span className="hidden sm:inline">Open</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        <nav className="w-full sm:w-auto order-3 sm:order-2 flex items-center gap-4 -mx-3 sm:mx-0 px-3 sm:px-0 pt-1.5 sm:pt-0 border-t sm:border-t-0 border-gray-100 dark:border-[#21262D]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-xs font-medium border-b-2 -mb-px transition-colors ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400"
                  : "border-transparent text-gray-500 dark:text-[#8B949E] hover:text-gray-900 dark:hover:text-[#F0F6FC]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1 overflow-hidden relative flex flex-col">
        <div className="flex-1 overflow-auto flex justify-center bg-[#F6F8FA] dark:bg-[#010409] relative isolate">
          {activeTab === "preview" && (
            <div className={`overflow-y-auto overflow-x-hidden relative isolate ${stageClass}`}>
              <ThemeRenderer theme={theme} isStandalone={false} viewportMode={deviceMode} />
            </div>
          )}

          {activeTab === "code" && (
            <div className="w-full h-full p-3 sm:p-4 bg-white dark:bg-[#0D1117]">
              <CodeViewer slug={theme.slug} componentName={theme.name} />
            </div>
          )}

          {activeTab === "recipe" && (
            <div className="w-full h-full p-3 sm:p-4 bg-white dark:bg-[#0D1117]">
              <AIRecipeViewer recipe={theme.aiRecipe} themeName={theme.name} />
            </div>
          )}
        </div>

        {showSpecs && (
          <div className="flex-shrink-0 max-h-60 overflow-y-auto border-t border-gray-200 dark:border-[#30363D] bg-white dark:bg-[#0D1117]">
            <ThemeMetadataPanel theme={theme} />
          </div>
        )}
      </div>
    </div>
  );
};
