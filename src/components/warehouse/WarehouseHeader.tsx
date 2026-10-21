"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon, Menu } from "lucide-react";
import { useColorMode } from "./ColorModeContext";
import { AppositoryMark } from "@/components/brand/AppositoryLogo";

interface WarehouseHeaderProps {
  onToggleSidebar?: () => void;
}

export const WarehouseHeader: React.FC<WarehouseHeaderProps> = ({ onToggleSidebar }) => {
  const { mode, toggleMode } = useColorMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="h-14 border-b border-gray-200 dark:border-[#30363D] bg-white dark:bg-[#0D1117] px-3 sm:px-5 flex items-center justify-between flex-shrink-0 select-none">
      <div className="flex items-center gap-1 min-w-0">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            aria-label="Open theme browser"
            className="md:hidden p-1.5 -ml-1 mr-1 rounded-md text-gray-500 dark:text-[#8B949E] hover:bg-gray-100 dark:hover:bg-[#161B22] transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}
        <a href="/" className="flex items-center gap-2.5 min-w-0" aria-label="Appository home">
          <AppositoryMark size={26} className="rounded-md flex-shrink-0" />
          <span className="font-semibold text-gray-900 dark:text-[#F0F6FC] tracking-tight text-[15px] truncate">
            Appository
          </span>
        </a>
      </div>

      <button
        onClick={toggleMode}
        aria-label="Toggle dark/light mode"
        className="p-1.5 rounded-md text-gray-500 dark:text-[#8B949E] hover:bg-gray-100 dark:hover:bg-[#161B22] hover:text-gray-900 dark:hover:text-[#F0F6FC] transition-colors flex-shrink-0"
      >
        {mounted ? (
          mode === "light" ? (
            <Moon className="w-4 h-4" />
          ) : (
            <Sun className="w-4 h-4" />
          )
        ) : (
          <div className="w-4 h-4" />
        )}
      </button>
    </header>
  );
};
