"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ArrowRight, ChevronDown, Check, Layers } from "lucide-react";
import { TaxonomyThemeItem, CANONICAL_CATEGORIES } from "@/data/themes/catalogue-taxonomy";

interface ThemeBrowserSidebarProps {
  themes: TaxonomyThemeItem[];
  activeSlug: string;
  onSelectTheme: (slug: string) => void;
}

export const ThemeBrowserSidebar: React.FC<ThemeBrowserSidebarProps> = ({
  themes,
  activeSlug,
  onSelectTheme,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All Themes");
  const [statusFilter, setStatusFilter] = useState<"all" | "implemented" | "planned">("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const implementedCount = themes.filter((t) => t.status === "implemented").length;
  const plannedCount = themes.length - implementedCount;

  const filteredThemes = themes.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      t.summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All Themes" ||
      t.category.toLowerCase().includes(selectedCategory.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "implemented" && t.status === "implemented") ||
      (statusFilter === "planned" && t.status === "planned");

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <aside className="w-full md:w-80 lg:w-96 flex flex-col h-full bg-[#F6F8FA] dark:bg-[#0D1117] border-r border-gray-200 dark:border-[#30363D] flex-shrink-0 text-left select-none relative z-20 font-sans transition-colors duration-200">
      {/* Top Search & Filter Bar */}
      <div className="p-4 bg-white dark:bg-[#161B22] border-b border-gray-200 dark:border-[#30363D] space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-[#F0F6FC]">
            Browse Themes
          </span>
          <span className="text-xs font-medium text-gray-500 dark:text-[#8B949E] bg-gray-100 dark:bg-[#21262D] px-2 py-0.5 rounded-md font-mono">
            {filteredThemes.length} / {themes.length}
          </span>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search themes or styles..."
            className="w-full pl-9 pr-3 py-2 bg-gray-100 dark:bg-[#0D1117] border border-transparent dark:border-[#30363D] rounded-md text-xs text-gray-900 dark:text-[#F0F6FC] placeholder-gray-500 dark:placeholder-gray-500 focus:bg-white dark:focus:bg-[#161B22] focus:border-blue-500 focus:outline-none transition-colors"
          />
        </div>

        {/* Custom Category Dropdown Styled to match the rest of Appository */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`w-full px-3 py-2 bg-gray-100 dark:bg-[#0D1117] border rounded-md text-xs font-medium text-left flex items-center justify-between transition-all ${
              isDropdownOpen
                ? "border-blue-500 bg-white dark:bg-[#161B22] ring-1 ring-blue-500/20"
                : "border-gray-200/80 dark:border-[#30363D] hover:bg-gray-200/60 dark:hover:bg-[#21262D]"
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <Layers className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
              <span className="truncate text-gray-900 dark:text-[#F0F6FC] font-medium">
                {selectedCategory}
              </span>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-gray-400 dark:text-gray-500 transition-transform duration-200 flex-shrink-0 ${
                isDropdownOpen ? "rotate-180 text-blue-500" : ""
              }`}
            />
          </button>

          {/* Floating Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1.5 z-50 bg-white dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] rounded-lg shadow-xl py-1.5 max-h-64 overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-150">
              {CANONICAL_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-xs flex items-center justify-between text-left transition-colors ${
                      isSelected
                        ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold"
                        : "text-gray-700 dark:text-[#C9D1D9] hover:bg-gray-100 dark:hover:bg-[#21262D] hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    <span className="truncate">{cat}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-blue-500 flex-shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Status Filter Tabs */}
        <div className="flex gap-1 pt-1">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`flex-1 py-1 px-2 text-[11px] font-semibold rounded transition-colors ${
              statusFilter === "all"
                ? "bg-blue-500 text-white shadow-sm"
                : "bg-gray-100 dark:bg-[#21262D] text-gray-600 dark:text-[#8B949E] hover:bg-gray-200 dark:hover:bg-[#30363D]"
            }`}
          >
            All ({themes.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("implemented")}
            className={`flex-1 py-1 px-2 text-[11px] font-semibold rounded transition-colors ${
              statusFilter === "implemented"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-gray-100 dark:bg-[#21262D] text-gray-600 dark:text-[#8B949E] hover:bg-gray-200 dark:hover:bg-[#30363D]"
            }`}
          >
            Live ({implementedCount})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("planned")}
            className={`flex-1 py-1 px-2 text-[11px] font-semibold rounded transition-colors ${
              statusFilter === "planned"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-gray-100 dark:bg-[#21262D] text-gray-600 dark:text-[#8B949E] hover:bg-gray-200 dark:hover:bg-[#30363D]"
            }`}
          >
            Planned ({plannedCount})
          </button>
        </div>
      </div>

      {/* Themes List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filteredThemes.map((item) => {
          const isImplemented = item.status === "implemented";
          const isActive = item.slug === activeSlug;

          return (
            <div
              key={item.id}
              onClick={() => onSelectTheme(item.slug)}
              className={`p-4 rounded-lg transition-all duration-200 text-left relative cursor-pointer ${
                isActive
                  ? "bg-blue-500 text-white shadow-sm"
                  : isImplemented
                  ? "bg-white dark:bg-[#161B22] text-gray-900 dark:text-[#F0F6FC] border border-gray-200/80 dark:border-[#30363D] hover:scale-[1.02]"
                  : "bg-white/70 dark:bg-[#161B22]/60 text-gray-700 dark:text-[#C9D1D9] border border-gray-200/60 dark:border-[#30363D]/60 hover:bg-white dark:hover:bg-[#161B22]"
              }`}
            >
              {/* Header row */}
              <div className="flex items-start justify-between gap-2">
                <h3
                  className={`text-sm font-bold tracking-tight ${
                    isActive ? "text-white" : "text-gray-900 dark:text-[#F0F6FC]"
                  }`}
                >
                  {item.name}
                </h3>

                {isImplemented ? (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-semibold rounded ${
                      isActive
                        ? "bg-white text-blue-600"
                        : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60"
                    }`}
                  >
                    Live
                  </span>
                ) : (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-medium rounded ${
                      isActive
                        ? "bg-blue-600 text-blue-100"
                        : "bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/40"
                    }`}
                  >
                    Planned
                  </span>
                )}
              </div>

              {/* Summary */}
              <p
                className={`mt-2 text-xs leading-relaxed line-clamp-2 ${
                  isActive ? "text-blue-50" : "text-gray-600 dark:text-[#8B949E]"
                }`}
              >
                {item.summary}
              </p>

              {/* Footer row */}
              <div className="mt-3 pt-2.5 border-t border-current/15 flex items-center justify-between text-[11px]">
                <span className={isActive ? "text-blue-100" : "text-gray-400 dark:text-gray-500"}>
                  {item.category.split(". ")[1] || item.category}
                </span>

                <span
                  className={`flex items-center gap-1 font-semibold text-xs ${
                    isActive ? "text-white" : isImplemented ? "text-blue-600 dark:text-blue-400" : "text-amber-600 dark:text-amber-400"
                  }`}
                >
                  <span>{isImplemented ? "Experience" : "Planned Spec"}</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}

        {filteredThemes.length === 0 && (
          <div className="py-12 px-4 text-center bg-white dark:bg-[#161B22] rounded-lg border border-gray-200 dark:border-[#30363D]">
            <p className="text-xs font-medium text-gray-600 dark:text-[#8B949E]">
              No matching themes found.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All Themes");
                setStatusFilter("all");
              }}
              className="mt-3 px-3 py-1.5 bg-blue-500 text-white text-xs font-semibold rounded-md hover:bg-blue-600 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Sidebar Footer Info */}
      <div className="p-3.5 bg-white dark:bg-[#161B22] border-t border-gray-200 dark:border-[#30363D] text-xs font-medium text-gray-500 dark:text-[#8B949E] flex items-center justify-between">
        <span className="font-mono">
          <strong className="text-emerald-600 dark:text-emerald-400">{implementedCount} Live</strong> · {plannedCount} Planned
        </span>
        <span className="text-blue-600 dark:text-blue-400 font-semibold truncate max-w-[160px] text-right">
          {themes.find((t) => t.slug === activeSlug)?.name || activeSlug}
        </span>
      </div>
    </aside>
  );
};
