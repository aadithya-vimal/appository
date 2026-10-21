"use client";

import React, { useState } from "react";
import { CanonicalTheme } from "@/types/theme";
import { Copy, Check } from "lucide-react";

interface ThemeSpecInspectorProps {
  theme: CanonicalTheme;
  isStandalone?: boolean;
}

/** Fallback view for taxonomy entries that have no registered component. */
export const ThemeSpecInspector: React.FC<ThemeSpecInspectorProps> = ({
  theme,
  isStandalone = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyPrompt = () => {
    if (theme.aiRecipe?.rawPrompt) {
      navigator.clipboard.writeText(theme.aiRecipe.rawPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC] p-6 sm:p-10 text-left">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-2.5 py-1 bg-white dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] text-xs text-gray-600 dark:text-[#C9D1D9] rounded-md hover:bg-gray-50 dark:hover:bg-[#21262D] transition-colors"
        >
          ← Appository
        </a>
      )}

      <div className="max-w-2xl mx-auto space-y-6">
        <div className="space-y-1.5">
          <p className="text-[11px] font-mono text-gray-400 dark:text-gray-500 uppercase">
            {theme.category}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">{theme.name}</h1>
          <p className="text-sm text-gray-600 dark:text-[#8B949E] leading-relaxed">
            {theme.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {theme.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 bg-gray-100 dark:bg-[#21262D] rounded text-[11px] text-gray-600 dark:text-[#8B949E]"
            >
              #{tag}
            </span>
          ))}
        </div>

        {theme.visualTokens.palette.length > 0 && (
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-wide text-gray-500 dark:text-[#8B949E] mb-2">
              Palette
            </h3>
            <div className="flex gap-1.5">
              {theme.visualTokens.palette.map((color) => (
                <div key={color} className="flex flex-col items-center gap-1">
                  <div
                    className="w-8 h-8 rounded-md border border-gray-200 dark:border-[#30363D]"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-[9px] font-mono text-gray-400 dark:text-gray-500">
                    {color}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {theme.aiRecipe?.rawPrompt && (
          <div className="border border-gray-200 dark:border-[#30363D] rounded-md overflow-hidden">
            <div className="px-4 py-2 bg-gray-50 dark:bg-[#161B22] border-b border-gray-200 dark:border-[#30363D] flex items-center justify-between">
              <h3 className="text-xs font-semibold">Build prompt</h3>
              <button
                onClick={handleCopyPrompt}
                className="px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:text-[#C9D1D9] border border-gray-200 dark:border-[#30363D] rounded hover:bg-white dark:hover:bg-[#0D1117] transition-colors flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="p-4 bg-gray-950 text-gray-100 text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
              {theme.aiRecipe.rawPrompt}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
