'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Terminal, AlertCircle, RefreshCw, Layers, Shield } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TerminalCommand {
  cmd: string;
  desc: string;
  security: string;
  last: string;
  change: string;
}

const COMMANDS: TerminalCommand[] = [
  { cmd: 'GP <GO>', desc: 'Line Chart Graph with Moving Averages', security: 'AAPL US Equity', last: '232.40', change: '+1.84' },
  { cmd: 'DES <GO>', desc: 'Security Description & Capital Structure', security: 'NVDA US Equity', last: '138.25', change: '+3.10' },
  { cmd: 'FA <GO>', desc: 'Standardized Financial Statements & Ratios', security: 'MSFT US Equity', last: '428.10', change: '-0.45' },
  { cmd: 'ECO <GO>', desc: 'Global Economic Calendar & Consensus Est', security: 'US CPI YoY', last: '2.4%', change: '-0.1%' },
];

export const AmberAmberOrangeMarketTerminalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeCommand, setActiveCommand] = useState<string>('GP <GO>');
  const [cmdInput, setCmdInput] = useState('');

  const selectedSpec = COMMANDS.find(c => c.cmd === activeCommand) || COMMANDS[0];

  return (
    <div className="relative min-h-screen bg-black text-[#FF9900] font-mono selection:bg-[#FF9900] selection:text-black text-xs leading-none overflow-x-clip">
      <ThemeNavbar slug="bloomberg-style" isStandalone={isStandalone} />
      <div id="hero">
      {/* Bloomberg Amber Header Bar */}
      <header className=" bg-black border-b-2 border-[#FF9900] px-4 py-2">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FF9900] text-black font-bold text-xs hover:bg-[#FFB84D] transition-colors"
            >
              <ArrowLeft size={12} /> <span className="font-black">ESC</span>
            </Link>
            <div className="flex items-center gap-2">
              <span className="font-black text-sm tracking-widest text-[#FF9900]">BLOOMBERG PROFESSIONAL</span>
              <span className="text-white text-[10px] bg-[#332200] px-2 py-0.5 border border-[#FF9900]/40 whitespace-nowrap">SEC: 4892-US</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white font-bold text-[11px] whitespace-nowrap">10:04:18 EST</span>
            <span className="bg-[#FF9900] text-black font-black px-2 py-0.5 whitespace-nowrap">CONNECTED</span>
          </div>
        </div>
      </header>

      {/* Main Terminal Command Line Studio */}
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Command Line Prompt */}
        <section className="bg-black p-4 border border-[#FF9900] space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold">&gt;&gt;</span>
            <input
              type="text"
              value={cmdInput}
              onChange={e => setCmdInput(e.target.value)}
              placeholder="ENTER MNEMONIC + <GO> (e.g. GP, DES, FA, ECO, WEI)..."
              className="w-full min-w-0 bg-transparent border-none text-[#FF9900] placeholder:text-[#885500] focus:outline-none font-bold text-xs"
            />
            <button className="bg-[#FF9900] text-black font-black px-4 py-1 text-xs flex-shrink-0 whitespace-nowrap">
              &lt;GO&gt;
            </button>
          </div>
        </section>

        {/* Mnemonic Fast Buttons */}
        <div className="flex flex-wrap gap-2">
          {COMMANDS.map(c => (
            <button
              key={c.cmd}
              onClick={() => setActiveCommand(c.cmd)}
              className={`px-3 py-1.5 font-bold border transition-colors ${
                activeCommand === c.cmd
                  ? 'bg-[#FF9900] text-black border-[#FF9900]'
                  : 'bg-black text-[#FF9900] border-[#885500] hover:border-[#FF9900]'
              }`}
            >
              {c.cmd}
            </button>
          ))}
        </div>

        {/* Main Terminal Screen Dump */}
        <section className="bg-[#0A0700] p-6 border-2 border-[#FF9900] space-y-4">
          <div className="flex justify-between items-center border-b border-[#FF9900]/40 pb-2">
            <span className="font-bold text-white text-sm">{selectedSpec.security}</span>
            <span className="font-bold text-base">LAST: {selectedSpec.last} ({selectedSpec.change})</span>
          </div>

          <p className="text-white text-xs">{selectedSpec.desc}</p>

          {/* High-Density Amber Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 text-[11px]">
            <div className="bg-black p-3 border border-[#885500]">
              <span className="text-[#885500] block">52W HIGH</span>
              <span className="text-white font-bold">237.23</span>
            </div>
            <div className="bg-black p-3 border border-[#885500]">
              <span className="text-[#885500] block">52W LOW</span>
              <span className="text-white font-bold">164.08</span>
            </div>
            <div className="bg-black p-3 border border-[#885500]">
              <span className="text-[#885500] block">MARKET CAP</span>
              <span className="text-white font-bold">3.54T</span>
            </div>
            <div className="bg-black p-3 border border-[#885500]">
              <span className="text-[#885500] block">P/E RATIO</span>
              <span className="text-white font-bold">34.2x</span>
            </div>
          </div>
        </section>
      </main>

      {/* Terminal Footer */}
      </div>
      <ThemeEcosystemSuite slug="bloomberg-style" footerNote={"BLOOMBERG, BLOOMBERG PROFESSIONAL ARE TRADEMARKS • Theme: Bloomberg-Style"} />
    </div>
  );
};
