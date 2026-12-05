"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Command, 
  Search, 
  ArrowRight, 
  Terminal, 
  Sparkles, 
  Zap, 
  FileText, 
  Settings, 
  Code,
  CornerDownLeft,
  Keyboard
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CommandPaletteProps {
  isStandalone?: boolean;
}

export const UniversalOmniSearchCommandPaletteWebsite: React.FC<CommandPaletteProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = [
    { title: "Switch Workspace: Autonomous Aviation Telemetry", shortcut: "⌘ W", section: "Navigation", icon: Zap },
    { title: "Deploy Production Pipeline (Zero-Downtime Canary)", shortcut: "⌘ ⇧ D", section: "DevOps", icon: Terminal },
    { title: "Generate WebGPU Compute Shader Embedding", shortcut: "⌘ G", section: "AI Lab", icon: Sparkles },
    { title: "Export Active Design System Tokens (JSON)", shortcut: "⌘ E", section: "Design", icon: Code },
    { title: "Toggle End-to-End Cryptographic Enclave", shortcut: "⌘ ⇧ K", section: "Security", icon: Settings }
  ];

  const filtered = actions.filter(a => 
    a.title.toLowerCase().includes(query.toLowerCase()) || 
    a.section.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={`relative min-h-screen bg-[#0a0b10] text-neutral-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="command-palette" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className="border-b border-neutral-800 bg-[#10121a] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">
            <Command className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              OMNI.CMD // SYSTEM COMMAND PALETTE
            </h1>
            <p className="text-[10px] text-neutral-400">GLOBAL FUZZY RUNNER • PRESS ⌘K ANYWHERE</p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 bg-neutral-900 border border-neutral-700 px-3 py-1 rounded text-xs text-neutral-300">
          <Keyboard className="w-3.5 h-3.5 text-indigo-400" />
          <span>⌘K ACTIVE</span>
        </div>
      </header>

      {/* Main Floating Modal Simulation */}
      <main className="max-w-3xl mx-auto p-4 sm:p-8 space-y-6">
        <div className="border border-neutral-700 bg-[#12141f] rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Search Input */}
          <div className="flex items-center space-x-3 p-4 border-b border-neutral-800 bg-[#161926]">
            <Search className="w-5 h-5 text-indigo-400 shrink-0" />
            <input
              type="text"
              placeholder="Type a command, script, or shortcut..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-neutral-500 font-mono"
              autoFocus
            />
            <span className="text-[10px] bg-neutral-800 border border-neutral-700 px-2 py-0.5 rounded text-neutral-400">ESC</span>
          </div>

          {/* Action List */}
          <div className="p-2 divide-y divide-neutral-800/40 max-h-[380px] overflow-y-auto">
            {filtered.map((action, idx) => {
              const Icon = action.icon;
              return (
                <div
                  key={idx}
                  onClick={() => setSelectedIndex(idx)}
                  className={`p-3 rounded-xl flex items-center justify-between cursor-pointer transition-all ${
                    selectedIndex === idx
                      ? "bg-indigo-600/20 border border-indigo-500/50 shadow-sm"
                      : "hover:bg-neutral-800/40"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${selectedIndex === idx ? "bg-indigo-600 text-white" : "bg-neutral-800 text-neutral-400"}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{action.title}</h4>
                      <span className="text-[10px] text-neutral-400">{action.section}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold bg-neutral-800 border border-neutral-700 px-2 py-0.5 rounded text-neutral-300">
                      {action.shortcut}
                    </span>
                    {selectedIndex === idx && (
                      <CornerDownLeft className="w-3.5 h-3.5 text-indigo-400" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Guide */}
          <div className="p-3 bg-[#0d0f17] border-t border-neutral-800 flex justify-between items-center text-[10px] text-neutral-500 font-mono">
            <div className="flex space-x-4">
              <span>↑↓ Navigate</span>
              <span>↵ Execute</span>
              <span>TAB Filter Category</span>
            </div>
            <span className="text-indigo-400 font-bold">5 ACTIONS READY</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="command-palette" footerNote={"© 2026 OMNI.CMD RUNTIME // UNIFIED COMMAND ORCHESTRATION"} />
    </div>
  );
};
