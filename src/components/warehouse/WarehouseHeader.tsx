"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeContext";
import { AppositoryMark } from "@/components/brand/AppositoryLogo";

export const WarehouseHeader: React.FC = () => {
  const { themeMode, toggleThemeMode } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="h-16 border-b border-gray-200 dark:border-[#30363D] bg-white dark:bg-[#0D1117] px-4 sm:px-6 flex items-center justify-between z-30 sticky top-0 font-sans select-none flex-shrink-0 transition-colors duration-200">
      {/* Brand logo & title */}
      <a href="/" className="flex items-center gap-3 group" aria-label="Appository home">
        <AppositoryMark
          size={32}
          className="shadow-sm rounded-[7px] group-hover:shadow-md group-hover:scale-[1.02] transition-all duration-200"
        />
        <span className="font-bold text-gray-900 dark:text-[#F0F6FC] tracking-tight text-xl leading-none">
          Appository
        </span>
      </a>

      {/* Right actions: Dark/Light Mode Toggle + Direct Link */}
      <div className="flex items-center gap-3">
        {/* Dark/Light Mode Toggle */}
        <button
          onClick={toggleThemeMode}
          aria-label="Toggle dark/light mode"
          title={`Switch to ${themeMode === "light" ? "Dark" : "Light"} mode`}
          className="p-2 rounded-md border border-gray-200 dark:border-[#30363D] bg-gray-50 dark:bg-[#161B22] text-gray-700 dark:text-[#C9D1D9] hover:bg-gray-100 dark:hover:bg-[#21262D] hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 hover:scale-105 active:scale-95"
        >
          {mounted ? (
            themeMode === "light" ? (
              <Moon className="w-4 h-4 text-gray-700" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" />
            )
          ) : (
            <div className="w-4 h-4" />
          )}
        </button>

        {/* Direct /glassmorphism button */}
        <a
          href="/glassmorphism"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-md transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
        >
          <span>Direct /glassmorphism</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
};
