"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, HardDrive, Cpu, Radio, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RetroTerminalWebsiteProps {
  isStandalone?: boolean;
}

export const RetroTerminalWebsite: React.FC<RetroTerminalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [cmdInput, setCmdInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "DEC VT100 VIDEO TERMINAL SYSTEM INITIALIZED (1978)",
    "ROM MONITOR V2.4 ... 64KB RAM OK ... PARITY CHECK PASSED",
    "TYPE 'HELP', 'UNAME', OR 'DATE' FOR SYSTEM INFORMATION",
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = cmdInput.trim().toLowerCase();
    let res = `COMMAND NOT FOUND: ${cmd}`;
    if (cmd === "help") res = "AVAILABLE COMMANDS: HELP, UNAME, DATE, WHO, CLEAR";
    if (cmd === "uname") res = "UNIX SYSTEM III PDP-11/70 DIGITAL EQUIPMENT CORP";
    if (cmd === "date") res = "SAT AUG 29 14:48:22 EST 1978";
    if (cmd === "who") res = "ROOT     TTY01    AUG 29 08:14 (CONSOLE)";
    if (cmd === "clear") {
      setHistory([]);
      setCmdInput("");
      return;
    }

    setHistory(prev => [...prev, `> ${cmdInput}`, res]);
    setCmdInput("");
  };

  return (
    <div className="relative min-h-screen w-full bg-[#100B02] text-[#FFB000] font-mono selection:bg-[#FFB000] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="retro-terminal" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* CRT Curvature and Scanline Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,176,0,0.03)_50%,rgba(0,0,0,0.4)_50%)] bg-[size:100%_4px] pointer-events-none z-20" />

      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Terminal Monitor Bezel Frame */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#1C1305] border-4 border-[#3D290A] shadow-[0_0_40px_rgba(255,176,0,0.2)] space-y-4">
          <div className="flex justify-between items-center text-xs text-[#FFB000]/70 border-b border-[#FFB000]/40 pb-2">
            <span>DEC VT100 CATHODE PHOSPHOR DISPLAY</span>
            <span>BAUD: 9600 · 80x24 COLS</span>
          </div>

          {/* Interactive Shell Output Buffer */}
          <div className="p-4 bg-black border border-[#FFB000]/50 rounded font-mono text-xs sm:text-sm space-y-1.5 min-h-[220px]">
            {history.map((h, i) => (
              <div key={i} className="text-[#FFB000] leading-relaxed break-words">{h}</div>
            ))}
            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
              <span className="text-[#FFB000] font-bold">&gt;</span>
              <input
                type="text"
                value={cmdInput}
                onChange={e => setCmdInput(e.target.value)}
                placeholder="type command..."
                className="flex-1 bg-transparent border-none outline-none text-[#FFB000] font-mono text-xs sm:text-sm placeholder-[#FFB000]/40"
              />
              <span className="w-2.5 h-4 bg-[#FFB000] animate-pulse" />
            </form>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="retro-terminal" />
    </div>
  );
};
