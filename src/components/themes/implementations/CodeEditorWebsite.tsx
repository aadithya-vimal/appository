"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { FileCode, GitBranch, Bell, Settings, Play } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CodeEditorWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeTab, setActiveTab] = useState("theme_engine.rs");

  const codeLines = [
    { num: 1, text: "use appository::core::{ThemeSpec, Viewport, Result};", type: "import" },
    { num: 2, text: "", type: "empty" },
    { num: 3, text: "/// Compiles a standalone theme composition into optimized WASM byte stream.", type: "comment" },
    { num: 4, text: "#[inline(always)]", type: "attr" },
    { num: 5, text: "pub fn synthesize_theme(slug: &str, spec: &ThemeSpec) -> Result<Vec<u8>> {", type: "fn" },
    { num: 6, text: "    let mut buffer = Vec::with_capacity(1024 * 64);", type: "var" },
    { num: 7, text: "    spec.emit_primitives(&mut buffer, Viewport::Desktop)?;", type: "call" },
    { num: 8, text: "    log::info!(\"Theme [{}] synthesized: {} bytes\", slug, buffer.len());", type: "macro" },
    { num: 9, text: "    Ok(buffer)", type: "ret" },
    { num: 10, text: "}", type: "close" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#181824] text-[#CDD6F4] font-mono selection:bg-[#585B70] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="code-editor" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-4">
        {/* Editor Chrome Frame */}
        <div className="border border-[#313244] rounded-2xl bg-[#1E1E2E] overflow-hidden shadow-2xl">
          {/* File Tabs Bar */}
          <div className="bg-[#181825] flex items-center justify-between border-b border-[#313244] px-4">
            <div className="flex items-center">
              {["theme_engine.rs", "layout.tsx", "tokens.json"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 text-xs flex items-center gap-2 border-r border-[#313244] transition-colors ${
                    activeTab === tab
                      ? "bg-[#1E1E2E] text-[#CBA6F7] font-bold border-t-2 border-t-[#CBA6F7]"
                      : "text-[#6C7086] hover:text-[#A6ADC8]"
                  }`}
                >
                  <FileCode className="w-3.5 h-3.5" />
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-[#A6ADC8]">
              <Play className="w-3.5 h-3.5 text-[#A6E3A1] hover:text-white cursor-pointer" />
              <span className="text-[10px] text-[#A6E3A1] font-bold">RUN TEST</span>
            </div>
          </div>

          {/* Breadcrumbs */}
          <div className="bg-[#1E1E2E] px-6 py-2 border-b border-[#313244] text-[11px] text-[#6C7086] flex items-center gap-1.5">
            <span>src</span>
            <span>/</span>
            <span>engine</span>
            <span>/</span>
            <span className="text-[#CDD6F4] font-bold">{activeTab}</span>
          </div>

          {/* Code Editor Body */}
          <div className="p-6 text-xs sm:text-sm leading-relaxed overflow-x-auto">
            {codeLines.map((line) => (
              <div key={line.num} className="flex gap-6 hover:bg-[#313244]/30 px-2 py-0.5 rounded">
                <span className="text-[#585B70] select-none text-right w-6 text-xs">{line.num}</span>
                <span
                  className={
                    line.type === "comment"
                      ? "text-[#6C7086] italic"
                      : line.type === "import"
                      ? "text-[#F38BA8]"
                      : line.type === "fn"
                      ? "text-[#89B4FA] font-bold"
                      : line.type === "macro"
                      ? "text-[#FAB387]"
                      : line.type === "attr"
                      ? "text-[#F9E2AF]"
                      : "text-[#CDD6F4]"
                  }
                >
                  {line.text}
                </span>
              </div>
            ))}
          </div>

          {/* Status Bar */}
          <div className="bg-[#11111B] px-4 py-1.5 border-t border-[#313244] text-[11px] text-[#A6ADC8] flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-[#89B4FA]">
                <GitBranch className="w-3 h-3" /> main
              </span>
              <span>0 errors, 0 warnings</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Ln 5, Col 34</span>
              <span>UTF-8</span>
              <span>Rust 1.78</span>
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="code-editor" />
    </div>
  );
};
