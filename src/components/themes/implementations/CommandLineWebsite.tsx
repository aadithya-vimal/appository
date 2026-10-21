"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, CornerDownLeft } from "lucide-react";

export const CommandLineWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [history, setHistory] = useState<string[]>([
    "appository init --profile=production",
    "Fetching theme artifacts... [DONE]",
    "appository build --target=wasm64",
    "Optimizing AST and pruning unused symbols... 0 errors, 0 warnings",
  ]);
  const [inputVal, setInputVal] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && inputVal.trim()) {
      setHistory((prev) => [
        ...prev,
        `$ ${inputVal}`,
        `Command executed: ${inputVal} (exit 0)`,
      ]);
      setInputVal("");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#00FF66] font-mono selection:bg-[#00FF66] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#00FF66] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // CLI
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-6">
        {/* Terminal window chrome */}
        <div className="border border-neutral-800 rounded-xl bg-[#0A0A0A] shadow-2xl overflow-hidden">
          <div className="bg-[#141414] px-4 py-3 flex items-center justify-between border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-xs text-neutral-400 font-bold">bash — 80×24</span>
            <div className="text-xs text-neutral-600 font-mono">UTF-8</div>
          </div>

          <div className="p-6 space-y-3 min-h-[420px] text-xs sm:text-sm font-mono">
            <div className="text-neutral-500">
              Appository CLI Shell v2.4.0 (x86_64-unknown-linux-gnu)
            </div>
            <div className="text-neutral-500">Type a command and press Enter...</div>

            {history.map((line, idx) => (
              <div
                key={idx}
                className={
                  line.startsWith("$")
                    ? "text-[#00E5FF] font-bold"
                    : line.includes("DONE")
                    ? "text-emerald-400"
                    : "text-neutral-300"
                }
              >
                {line}
              </div>
            ))}

            <div className="flex items-center gap-2 pt-2">
              <span className="text-[#00FF66] font-bold">dev@appository:~$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type command here..."
                className="flex-1 bg-transparent border-none outline-none text-white font-mono placeholder:text-neutral-600 text-xs sm:text-sm"
                autoFocus
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
