"use client";

import React from "react";
import { CanonicalTheme } from "@/types/theme";

interface ThemeMetadataPanelProps {
  theme: CanonicalTheme;
}

export const ThemeMetadataPanel: React.FC<ThemeMetadataPanelProps> = ({ theme }) => {
  return (
    <div className="p-4 sm:p-6 bg-white dark:bg-[#0D1117] border-t border-gray-200 dark:border-[#30363D] text-left space-y-4 font-sans select-none transition-colors duration-200">
      {/* Top row: Philosophy & Context */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Philosophy */}
        <div className="lg:col-span-7 space-y-1.5 border-b lg:border-b-0 lg:border-r border-gray-200 dark:border-[#30363D] pb-4 lg:pb-0 lg:pr-6">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>Theme Philosophy</span>
          </div>
          <p className="text-xs text-gray-600 dark:text-[#8B949E] leading-relaxed font-normal">
            {theme.philosophy}
          </p>
        </div>

        {/* Recommended Context */}
        <div className="lg:col-span-5 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>Optimal Archetype & Context</span>
          </div>
          <div className="text-xs text-blue-700 dark:text-blue-300 font-semibold bg-blue-50 dark:bg-blue-950/40 p-2 rounded-md border border-blue-100 dark:border-blue-900/60">
            {theme.archetype}
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {theme.context.recommendedUseCases.map((useCase, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium px-2 py-0.5 bg-gray-100 dark:bg-[#21262D] rounded-md text-gray-700 dark:text-[#C9D1D9]"
              >
                {useCase}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Modifiers row (Level 2 Taxonomy) */}
      <div className="pt-3 border-t border-gray-100 dark:border-[#30363D]">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-[#F0F6FC] uppercase tracking-wider mb-2.5">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          <span>Active Modifiers (Level 2 Taxonomy)</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {theme.modifiers.map((mod) => (
            <div
              key={mod.category}
              className="p-2.5 bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] rounded-md text-[11px]"
            >
              <div className="text-[10px] font-semibold text-gray-500 dark:text-[#8B949E] uppercase">
                {mod.category}
              </div>
              <div className="text-gray-900 dark:text-[#F0F6FC] font-semibold truncate mt-0.5">
                {mod.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tags and Related in Clean Flat Pills */}
      <div className="pt-2 border-t border-gray-100 dark:border-[#30363D] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-gray-500 dark:text-[#8B949E] mr-1">Tags:</span>
          {theme.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2 py-0.5 bg-gray-100 dark:bg-[#21262D] rounded-md text-gray-700 dark:text-[#C9D1D9] hover:bg-blue-500 hover:text-white transition-colors cursor-default"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-[#8B949E]">
          <span className="font-semibold">Related:</span>
          {theme.relatedThemes.map((r, i) => (
            <span key={i} className="text-gray-700 dark:text-[#C9D1D9] hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              {r}
              {i < theme.relatedThemes.length - 1 ? " · " : ""}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
