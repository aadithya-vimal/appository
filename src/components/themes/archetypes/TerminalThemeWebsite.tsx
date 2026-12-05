"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal, Shield, Cpu, Activity, ArrowUpRight, Copy, Check, Play, CornerDownLeft, RefreshCw } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TerminalThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const TerminalThemeWebsite: React.FC<TerminalThemeWebsiteProps> = ({
  themeName = "Terminal",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [history, setHistory] = useState<string[]>([
    "INITIALIZING KERNEL v4.19-GENESIS...",
    "MOUNTING OPTICAL RUNTIME // ALL SUBSYSTEMS NOMINAL",
    "TYPE 'help' FOR AVAILABLE TELEMETRY COMMANDS.",
  ]);
  const [inputVal, setInputVal] = useState("");
  const [copied, setCopied] = useState(false);
  const [statusLog, setStatusLog] = useState("SECURE_CHANNEL_READY");
  const bottomRef = useRef<HTMLDivElement>(null);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    const newHistory = [...history, `root@appository:~$ ${cmd}`];

    switch (cmd.toLowerCase()) {
      case "help":
        newHistory.push(
          "COMMAND LIST:",
          "  help      - Display available console operations",
          "  status    - Probe subsystem telemetry & latency",
          "  scan      - Execute node security perimeter audit",
          "  tokens    - Output core monospace design tokens",
          "  clear     - Wipe command terminal history"
        );
        break;
      case "status":
        newHistory.push(
          "[SYS] STATUS: OPTIMAL (60 FPS)",
          "[NET] LATENCY: 0.18ms EDGE WORKER",
          "[MEM] ALLOC: 42.1MB / 512MB POOL"
        );
        break;
      case "scan":
        newHistory.push(
          "SCANNING NODES...",
          "  0x01 [PASS] 0.00ms JITTER",
          "  0x02 [PASS] CIPHER VALIDATED (AES-GCM)",
          "AUDIT COMPLETE: 0 ANOMALIES DETECTED."
        );
        break;
      case "tokens":
        newHistory.push(
          "DESIGN TOKENS:",
          "  --bg: #090D08 (Phosphor Black)",
          "  --fg: #39FF14 (Electric Neon Green)",
          "  --font: JetBrains Mono / Monospace",
          "  --border: 1px solid #1E3A1A"
        );
        break;
      case "clear":
        setHistory([]);
        setInputVal("");
        return;
      default:
        newHistory.push(`ERR: Unknown command '${cmd}'. Type 'help' for valid operations.`);
        break;
    }

    setHistory(newHistory);
    setInputVal("");
    setStatusLog(`EXEC_${cmd.toUpperCase().slice(0, 8)}`);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <div className="relative min-h-screen w-full bg-[#080C08] text-[#39FF14] font-mono selection:bg-[#39FF14] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="terminal" isStandalone={isStandalone} />
      <div id="hero">
      {/* CRT Scanline Simulation Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,30,18,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[size:100%_4px] pointer-events-none z-20 opacity-60" />

      {/* Floating Standalone Return Button */}

      {/* Top Telemetry Header */}
      <header className=" bg-[#080C08]/95 border-b border-[#1E3A1A] px-4 sm:px-6 py-3 flex flex-wrap gap-2 items-center justify-between text-xs backdrop-blur-sm">
        <div className="flex items-center gap-2.5">
          <Terminal className="w-4 h-4 text-[#39FF14] animate-pulse" />
          <span className="font-bold tracking-wider uppercase">{themeName} // CONSOLE</span>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-[#22c55e]/80">
          <span className="hidden sm:inline">STATE: {statusLog}</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-ping" />
            <span>ONLINE</span>
          </span>
        </div>
      </header>

      {/* Main Terminal Experience */}
      <main className={`max-w-6xl mx-auto p-4 sm:p-8 space-y-8 ${isMobileView ? "pt-4" : "pt-8"}`}>
        {/* Terminal Screen Container */}
        <div className="rounded-lg bg-[#050805] border-2 border-[#1E3A1A] p-4 sm:p-6 shadow-[0_0_30px_rgba(57,255,20,0.06)] relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#1E3A1A] pb-3 mb-4 text-xs text-[#22c55e]/60">
            <span>TERMINAL RUNTIME v2.8</span>
            <span>UTF-8 // MONO</span>
          </div>

          {/* Log stream */}
          <div className="space-y-1 text-xs sm:text-sm leading-relaxed max-h-72 overflow-y-auto pr-2">
            {history.map((log, idx) => (
              <div key={idx} className={log.startsWith("root@") ? "text-[#39FF14] font-bold" : "text-[#22c55e]/90"}>
                {log}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Interactive Prompt Form */}
          <form onSubmit={handleCommand} className="mt-4 pt-3 border-t border-[#1E3A1A] flex items-center gap-2">
            <span className="text-[#39FF14] font-bold text-xs sm:text-sm">root@appository:~$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="type 'help' or command..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-[#39FF14] placeholder-[#22c55e]/40 focus:outline-none min-w-0"
              autoFocus
            />
            <button
              type="submit"
              className="px-3 py-1 bg-[#1E3A1A] hover:bg-[#39FF14] hover:text-black text-[#39FF14] text-xs font-bold transition-colors rounded"
            >
              EXEC
            </button>
          </form>
        </div>

        {/* Telemetry Diagnostics Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
          <div className="p-4 rounded bg-[#050805] border border-[#1E3A1A]">
            <div className="flex items-center justify-between text-xs text-[#22c55e]/70 mb-2">
              <span className="font-bold">SYSTEM METRICS</span>
              <Cpu className="w-3.5 h-3.5 text-[#39FF14]" />
            </div>
            <div className="text-xl font-bold text-[#39FF14]">60.0 FPS</div>
            <div className="text-[11px] text-[#22c55e]/60 mt-1">Zero latency execution buffer</div>
          </div>

          <div className="p-4 rounded bg-[#050805] border border-[#1E3A1A]">
            <div className="flex items-center justify-between text-xs text-[#22c55e]/70 mb-2">
              <span className="font-bold">SECURITY AUDIT</span>
              <Shield className="w-3.5 h-3.5 text-[#39FF14]" />
            </div>
            <div className="text-xl font-bold text-[#39FF14]">COMPLIANT</div>
            <div className="text-[11px] text-[#22c55e]/60 mt-1">WCAG AAA contrast verified</div>
          </div>

          <div className="p-4 rounded bg-[#050805] border border-[#1E3A1A]">
            <div className="flex items-center justify-between text-xs text-[#22c55e]/70 mb-2">
              <span className="font-bold">COMMUNICATION</span>
              <Activity className="w-3.5 h-3.5 text-[#39FF14]" />
            </div>
            <div className="text-xl font-bold text-[#39FF14]">STATIC EDGE</div>
            <div className="text-[11px] text-[#22c55e]/60 mt-1">Zero backend requirement</div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="terminal" />
    </div>
  );
};
