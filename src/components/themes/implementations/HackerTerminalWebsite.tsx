"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, Shield, Lock, Skull, Wifi, Server, Play } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HackerTerminalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [commandInput, setCommandInput] = useState<string>("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "[INIT] Offensive Security Red-Team Suite v4.8 loaded.",
    "[NMAP] Scanning target subnet 192.168.1.0/24 ... 4 open ports discovered.",
    "[EXPLOIT] CVE-2026-8812 payload staged in memory buffer 0x7FFF.",
    "Type 'pwn', 'scan', 'inject', or 'help' to issue tactical commands.",
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = commandInput.trim().toLowerCase();
    let response = `bash: ${cmd}: command unrecognized. Type 'help' for tactical syntax.`;

    if (cmd === "help") {
      response = "COMMANDS: 'scan' (subnet audit), 'inject' (payload delivery), 'pwn' (gain root), 'clear' (purge buffer)";
    } else if (cmd === "scan") {
      response = "[AUDIT] Port 22: OPEN (OpenSSH 9.2) | Port 443: OPEN (TLS 1.3) | Port 8080: VULNERABLE (Apache Struts)";
    } else if (cmd === "inject") {
      response = "[INJECT] Remote memory buffer overflow dispatched! Shellcode executed at 0xDEADBEEF.";
    } else if (cmd === "pwn") {
      response = "[ROOT ACCESSED] UID=0(root) GID=0(root) GROUPS=0(root). ACCESS GRANTED.";
    } else if (cmd === "clear") {
      setTerminalHistory([]);
      setCommandInput("");
      return;
    }

    setTerminalHistory((prev) => [...prev, `root@kali:~# ${commandInput}`, response]);
    setCommandInput("");
  };

  return (
    <div className="relative min-h-screen w-full bg-[#08090C] text-[#00FF66] font-mono selection:bg-[#FF003C] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="hacker-terminal" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* CRT Scanline Filter Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.6)_50%)] bg-[size:100%_4px] pointer-events-none z-20" />

      {/* Floating Standalone Return Button */}

      {/* Main Terminal Frame */}
      <div className="max-w-5xl mx-auto space-y-6 relative z-10">
        {/* Top Header */}
        <header className="p-4 rounded-lg bg-[#0E1015] border border-[#FF003C]/50 shadow-[0_0_20px_rgba(255,0,60,0.2)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#FF003C]/10 border border-[#FF003C] flex items-center justify-center text-[#FF003C] shadow-[0_0_10px_#FF003C]">
              <Skull className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black uppercase tracking-wider text-white">
                  KALI-ARCH OFFENSIVE SECURITY SUITE
                </h1>
                <span className="px-2 py-0.5 bg-[#FF003C] text-white text-[10px] font-black uppercase rounded">
                  RED TEAM LIVE
                </span>
              </div>
              <span className="text-xs text-neutral-400">
                IP: 10.240.88.192 · PROXY: TOR_CHAIN · INTERFACE: ETH0 [PROMISCUOUS]
              </span>
            </div>
          </div>
        </header>

        {/* Live Terminal Output Console Window */}
        <section className="rounded-lg bg-[#050608] border border-[#00FF66]/40 shadow-[0_0_25px_rgba(0,255,102,0.15)] overflow-hidden">
          <div className="p-3 bg-[#0E1015] border-b border-[#00FF66]/30 flex items-center justify-between text-xs text-neutral-400">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#00FF66]" />
              <span className="font-bold text-white uppercase">/BIN/BASH · INTERACTIVE TTY</span>
            </div>
            <span className="text-[10px] text-[#00FF66]">PTRACE_ATTACHED</span>
          </div>

          <div className="p-4 sm:p-6 min-h-[300px] max-h-[420px] overflow-y-auto space-y-2 text-xs sm:text-sm">
            {terminalHistory.map((line, idx) => (
              <div
                key={idx}
                className={
                  line.startsWith("root@")
                    ? "text-white font-bold"
                    : line.includes("CVE") || line.includes("ROOT")
                    ? "text-[#FF003C] font-black"
                    : "text-[#00FF66]"
                }
              >
                {line}
              </div>
            ))}
          </div>

          {/* Command Input Prompt Form */}
          <form onSubmit={handleCommand} className="p-3 bg-[#0E1015] border-t border-[#00FF66]/30 flex items-center gap-2">
            <span className="text-[#FF003C] font-black text-xs sm:text-sm whitespace-nowrap">
              root@kali:~#
            </span>
            <input
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder="Enter command (e.g. 'scan', 'inject', 'pwn')..."
              className="w-full bg-transparent text-white text-xs sm:text-sm font-mono focus:outline-none placeholder-neutral-600"
            />
            <button
              type="submit"
              className="px-3 py-1 bg-[#00FF66] text-black font-black text-xs uppercase rounded hover:bg-emerald-400 transition-colors"
            >
              EXEC
            </button>
          </form>
        </section>

        {/* Tactical Subnet Recon Cards */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-4 rounded-lg bg-[#0E1015] border border-[#00FF66]/20 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">PORT 22 / SSH</span>
            <div className="text-white font-bold text-sm">OpenSSH 9.2p1</div>
            <p className="text-xs text-neutral-400">RSA 4096-bit key exchange. Brute-force throttling active.</p>
          </div>

          <div className="p-4 rounded-lg bg-[#0E1015] border border-[#FF003C]/40 space-y-1">
            <span className="text-[10px] text-[#FF003C] font-bold uppercase">PORT 8080 / HTTP</span>
            <div className="text-[#FF003C] font-bold text-sm">VULNERABLE: Struts2</div>
            <p className="text-xs text-neutral-400">Remote code execution vector identified in OGNL parser.</p>
          </div>

          <div className="p-4 rounded-lg bg-[#0E1015] border border-[#00FF66]/20 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">PORT 443 / HTTPS</span>
            <div className="text-white font-bold text-sm">NGINX Reverse Proxy</div>
            <p className="text-xs text-neutral-400">Valid Let's Encrypt certificate. TLS 1.3 enforced.</p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="hacker-terminal" />
    </div>
  );
};
