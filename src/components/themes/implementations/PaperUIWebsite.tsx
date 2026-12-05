"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { CheckSquare, Square, Pin, Edit3 } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PaperUIWebsiteProps {
  isStandalone?: boolean;
}

export const PaperUIWebsite: React.FC<PaperUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [tasks, setTasks] = useState([
    { id: 1, text: "Finish chapter on architectural proportions", done: true },
    { id: 2, text: "Review letterpress paper stock samples", done: false },
    { id: 3, text: "Mix custom cobalt blue oil-based ink", done: false },
  ]);

  return (
    <div className="relative min-h-screen w-full bg-[#E5DFD3] text-[#1E293B] font-mono selection:bg-[#FDE047] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="paper-ui" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-3xl mx-auto space-y-6">
        {/* Ruled Notebook Paper Sheet */}
        <div className="p-8 sm:p-12 bg-[#FFFDF7] rounded-lg shadow-[0_15px_30px_rgba(0,0,0,0.12)] border border-[#D5CEBF] relative overflow-hidden space-y-6">
          {/* Red Left Margin Line */}
          <div className="absolute top-0 bottom-0 left-12 sm:left-16 w-0.5 bg-red-400 opacity-60" />

          <div className="pl-8 sm:pl-12 space-y-4">
            <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-200 pb-2">
              <span>DATE: SATURDAY AUG 29</span>
              <span>PAGE: 42 // FIELD JOURNAL</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-800">
              Handwritten Field Notes
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Blue horizontal rule spacing, vertical red margin boundaries, sticky note reminders, and tactile pencil sketching.
            </p>

            {/* Checklist Tasks */}
            <div className="space-y-3 pt-4 text-xs sm:text-sm">
              {tasks.map(t => (
                <div
                  key={t.id}
                  onClick={() => setTasks(tasks.map(item => item.id === t.id ? { ...item, done: !item.done } : item))}
                  className="flex items-center gap-3 cursor-pointer select-none"
                >
                  {t.done ? (
                    <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                  <span className={t.done ? "line-through text-slate-400" : "text-slate-800"}>{t.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="paper-ui" />
    </div>
  );
};
