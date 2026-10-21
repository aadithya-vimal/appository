"use client";

import React from "react";
import { CanonicalTheme } from "@/types/theme";

interface ThemeMetadataPanelProps {
  theme: CanonicalTheme;
}

export const ThemeMetadataPanel: React.FC<ThemeMetadataPanelProps> = ({ theme }) => {
  return (
    <div className="p-4 bg-white dark:bg-[#0D1117] text-left space-y-3 select-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 space-y-1">
          <h3 className="text-[11px] font-medium uppercase tracking-wide text-gray-500 dark:text-[#8B949E]">
            Philosophy
          </h3>
          <p className="text-xs text-gray-600 dark:text-[#8B949E] leading-relaxed">
            {theme.philosophy}
          </p>
        </div>

        <div className="lg:col-span-5 space-y-1.5">
          <h3 className="text-[11px] font-medium uppercase tracking-wide text-gray-500 dark:text-[#8B949E]">
            Archetype
          </h3>
          <p className="text-xs text-gray-900 dark:text-[#F0F6FC] font-medium">{theme.archetype}</p>
          <div className="flex flex-wrap gap-1 pt-0.5">
            {theme.context.recommendedUseCases.map((useCase, idx) => (
              <span
                key={idx}
                className="text-[10px] px-1.5 py-0.5 bg-gray-100 dark:bg-[#21262D] rounded text-gray-600 dark:text-[#8B949E]"
              >
                {useCase}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-gray-100 dark:border-[#21262D]">
        <h3 className="text-[11px] font-medium uppercase tracking-wide text-gray-500 dark:text-[#8B949E] mb-1.5">
          Tokens
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
          {theme.modifiers.map((mod) => (
            <div
              key={`${mod.category}-${mod.name}`}
              className="px-2 py-1.5 bg-gray-50 dark:bg-[#161B22] border border-gray-100 dark:border-[#21262D] rounded text-[11px] flex items-center justify-between gap-2"
            >
              <span className="text-gray-500 dark:text-[#8B949E] truncate">{mod.name}</span>
              <span className="text-gray-900 dark:text-[#F0F6FC] font-mono text-[10px] truncate">
                {mod.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-gray-100 dark:border-[#21262D] flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500 dark:text-[#8B949E]">
        <span className="flex flex-wrap items-center gap-1">
          <span className="font-medium">Tags</span>
          {theme.tags.map((tag) => (
            <span key={tag} className="text-gray-600 dark:text-[#8B949E]">
              #{tag}
            </span>
          ))}
        </span>
        {theme.relatedThemes.length > 0 && (
          <span className="flex flex-wrap items-center gap-1">
            <span className="font-medium">Related</span>
            {theme.relatedThemes.map((slug, i) => (
              <span key={slug} className="text-gray-700 dark:text-[#C9D1D9]">
                {slug}
                {i < theme.relatedThemes.length - 1 ? " ·" : ""}
              </span>
            ))}
          </span>
        )}
      </div>
    </div>
  );
};
