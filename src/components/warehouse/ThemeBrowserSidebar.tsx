"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, Check, X } from "lucide-react";
import { TaxonomyThemeItem, CANONICAL_CATEGORIES } from "@/data/themes/catalogue-taxonomy";

interface ThemeBrowserSidebarProps {
  themes: TaxonomyThemeItem[];
  activeSlug: string;
  onSelectTheme: (slug: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const ThemeBrowserSidebar: React.FC<ThemeBrowserSidebarProps> = ({
  themes,
  activeSlug,
  onSelectTheme,
  isOpen = false,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Themes");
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

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const query = searchQuery.toLowerCase();
  const filteredThemes = themes.filter((t) => {
    const matchesSearch =
      !query ||
      t.name.toLowerCase().includes(query) ||
      t.tags.some((tag) => tag.toLowerCase().includes(query)) ||
      t.summary.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "All Themes" || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {isOpen && (
        <button
          aria-label="Close theme browser"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] md:static md:z-auto md:w-72 lg:w-80 md:max-w-none md:translate-x-0 flex flex-col h-full bg-white dark:bg-[#0D1117] border-r border-gray-200 dark:border-[#30363D] flex-shrink-0 select-none transition-transform duration-200 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="md:hidden flex items-center justify-between px-3 h-12 border-b border-gray-200 dark:border-[#30363D]">
          <span className="text-[11px] font-medium uppercase tracking-wide text-gray-500 dark:text-[#8B949E]">
            Themes
          </span>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 -mr-1 rounded-md text-gray-500 dark:text-[#8B949E] hover:bg-gray-100 dark:hover:bg-[#161B22] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-3 border-b border-gray-200 dark:border-[#30363D] space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wide text-gray-500 dark:text-[#8B949E]">
            Themes
          </span>
          <span className="text-[11px] text-gray-400 dark:text-gray-500 tabular-nums">
            {filteredThemes.length}/{themes.length}
          </span>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search…"
            className="w-full pl-8 pr-2 py-1.5 bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] rounded-md text-xs text-gray-900 dark:text-[#F0F6FC] placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:bg-white dark:focus:bg-[#161B22]"
          />
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`w-full px-2.5 py-1.5 bg-gray-50 dark:bg-[#161B22] border rounded-md text-xs text-left flex items-center justify-between transition-colors ${
              isDropdownOpen
                ? "border-blue-500"
                : "border-gray-200 dark:border-[#30363D] hover:bg-gray-100 dark:hover:bg-[#21262D]"
            }`}
          >
            <span className="truncate text-gray-900 dark:text-[#F0F6FC]">{selectedCategory}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-gray-400 flex-shrink-0 ml-1.5 transition-transform ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 z-50 bg-white dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] rounded-md py-1 max-h-64 overflow-y-auto">
              {CANONICAL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full px-2.5 py-1.5 text-xs flex items-center justify-between text-left ${
                    selectedCategory === cat
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30"
                      : "text-gray-700 dark:text-[#C9D1D9] hover:bg-gray-50 dark:hover:bg-[#21262D]"
                  }`}
                >
                  <span className="truncate">{cat}</span>
                  {selectedCategory === cat && <Check className="w-3 h-3 flex-shrink-0 ml-1.5" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredThemes.map((item) => {
          const isActive = item.slug === activeSlug;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTheme(item.slug)}
              className={`w-full text-left px-3.5 py-2.5 border-b border-gray-100 dark:border-[#161B22] transition-colors ${
                isActive
                  ? "bg-blue-50 dark:bg-blue-950/30"
                  : "hover:bg-gray-50 dark:hover:bg-[#161B22]"
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3
                  className={`text-[13px] font-medium truncate ${
                    isActive
                      ? "text-blue-700 dark:text-blue-300"
                      : "text-gray-900 dark:text-[#F0F6FC]"
                  }`}
                >
                  {item.name}
                </h3>
                <span className="text-[10px] text-gray-400 dark:text-gray-500 flex-shrink-0">
                  {item.categoryNumber}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-gray-500 dark:text-[#8B949E] line-clamp-1">
                {item.summary}
              </p>
            </button>
          );
        })}

        {filteredThemes.length === 0 && (
          <div className="px-4 py-10 text-center">
            <p className="text-xs text-gray-500 dark:text-[#8B949E]">No matching themes.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All Themes");
              }}
              className="mt-2 text-xs text-blue-600 dark:text-blue-400 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
      </aside>
    </>
  );
};
