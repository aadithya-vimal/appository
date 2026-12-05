"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Terminal, 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Globe2, 
  Zap, 
  Search,
  DollarSign
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DenseInfoProps {
  isStandalone?: boolean;
}

export const BloombergTerminalDenseInformationGridWebsite: React.FC<DenseInfoProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [tickerTick, setTickerTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerTick(t => t + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`relative min-h-screen bg-black text-[#ff9900] font-mono select-none text-[11px] leading-tight antialiased ${isStandalone ? "" : "p-1"} overflow-x-clip`}>
      <ThemeNavbar slug="dense-information" isStandalone={isStandalone} />
      <div id="hero">
      {/* Dense Terminal Top Bar */}
      <header className="bg-[#111] border-b border-[#333] px-3 py-1.5 flex flex-wrap gap-2 justify-between items-center text-[10px]">
        <div className="flex items-center space-x-2">
          <span className="bg-[#ff9900] text-black font-black px-1.5 py-0.5">BLOOMBERG // B-PIPE</span>
          <span className="text-[#888]">EQUITY &lt;GO&gt; | PORTFOLIO DESK 04</span>
        </div>
        <div className="flex items-center space-x-4 text-[#aaa]">
          <span>NY: 09:44:12</span>
          <span>LON: 14:44:12</span>
          <span>TYO: 23:44:12</span>
          <span className="text-[#00ff66] font-bold">FEED: LIVE (4.2k msg/s)</span>
        </div>
      </header>

      {/* Main Multi-Pane Dense Grid */}
      <main className="p-2 grid grid-cols-1 lg:grid-cols-12 gap-1.5">
        {/* Left Column: Macro & Currencies (4 cols) */}
        <section className="lg:col-span-4 border border-[#333] bg-[#080808] p-2 space-y-2">
          <div className="bg-[#222] text-white px-2 py-0.5 font-bold flex justify-between">
            <span>FX SPOT &amp; COMMODITIES</span>
            <span className="text-[#ff9900]">G10 CURRENCIES</span>
          </div>

          <div className="w-full overflow-x-auto">
          <table className="w-full text-left text-[10px]">
            <thead>
              <tr className="text-[#666] border-b border-[#222]">
                <th>PAIR</th>
                <th className="text-right">BID</th>
                <th className="text-right">ASK</th>
                <th className="text-right">CHG</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181818]">
              <tr><td>EUR/USD</td><td className="text-right text-white">1.0894</td><td className="text-right text-white">1.0896</td><td className="text-right text-[#00ff66]">+0.14%</td></tr>
              <tr><td>USD/JPY</td><td className="text-right text-white">154.20</td><td className="text-right text-white">154.22</td><td className="text-right text-[#ff3333]">-0.32%</td></tr>
              <tr><td>GBP/USD</td><td className="text-right text-white">1.2980</td><td className="text-right text-white">1.2982</td><td className="text-right text-[#00ff66]">+0.08%</td></tr>
              <tr><td>XAU/USD (Gold)</td><td className="text-right text-white">2,514.80</td><td className="text-right text-white">2,515.20</td><td className="text-right text-[#00ff66]">+0.94%</td></tr>
              <tr><td>BRENT CRUDE</td><td className="text-right text-white">78.42</td><td className="text-right text-white">78.46</td><td className="text-right text-[#ff3333]">-1.20%</td></tr>
            </tbody>
          </table>
          </div>
        </section>

        {/* Center Column: Equities Order Book (5 cols) */}
        <section className="lg:col-span-5 border border-[#333] bg-[#080808] p-2 space-y-2">
          <div className="bg-[#222] text-white px-2 py-0.5 font-bold flex justify-between">
            <span>US TECH EQUITIES DEPTH OF BOOK</span>
            <span className="text-[#00ff66]">NASDAQ 100</span>
          </div>

          <div className="w-full overflow-x-auto">
          <table className="w-full text-left text-[10px]">
            <thead>
              <tr className="text-[#666] border-b border-[#222]">
                <th>TICKER</th>
                <th>NAME</th>
                <th className="text-right">PRICE</th>
                <th className="text-right">CHG</th>
                <th className="text-right">VOL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#181818]">
              <tr><td className="text-white font-bold">NVDA</td><td>NVIDIA Corp</td><td className="text-right text-white">$128.45</td><td className="text-right text-[#00ff66]">+3.84%</td><td className="text-right text-[#888]">42.8M</td></tr>
              <tr><td className="text-white font-bold">AAPL</td><td>Apple Inc</td><td className="text-right text-white">$224.20</td><td className="text-right text-[#00ff66]">+0.65%</td><td className="text-right text-[#888]">28.1M</td></tr>
              <tr><td className="text-white font-bold">MSFT</td><td>Microsoft</td><td className="text-right text-white">$448.90</td><td className="text-right text-[#ff3333]">-0.42%</td><td className="text-right text-[#888]">19.4M</td></tr>
              <tr><td className="text-white font-bold">TSLA</td><td>Tesla Inc</td><td className="text-right text-white">$218.80</td><td className="text-right text-[#00ff66]">+4.12%</td><td className="text-right text-[#888]">64.2M</td></tr>
            </tbody>
          </table>
          </div>
        </section>

        {/* Right Column: Live News Wire (3 cols) */}
        <section className="lg:col-span-3 border border-[#333] bg-[#080808] p-2 space-y-2">
          <div className="bg-[#222] text-white px-2 py-0.5 font-bold flex justify-between">
            <span>TOP WIRE NEWS</span>
            <span className="text-[#ff9900]">FIRST WORD</span>
          </div>

          <div className="space-y-1.5 text-[9px]">
            <div className="border-b border-[#222] pb-1">
              <span className="text-[#00ff66] font-bold">09:42</span> <span className="text-white">FED HOLDS BENCHMARK RATE AT 5.25%</span>
            </div>
            <div className="border-b border-[#222] pb-1">
              <span className="text-[#00ff66] font-bold">09:38</span> <span className="text-white">CHIP FOUNDRY CAPEX EXPANDS BY $14B</span>
            </div>
            <div className="border-b border-[#222] pb-1">
              <span className="text-[#00ff66] font-bold">09:30</span> <span className="text-white">US INITIAL JOBLESS CLAIMS BEAT CONSENSUS</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Command Prompt */}
      </div>
      <ThemeEcosystemSuite slug="dense-information" footerNote={"&gt; CMD: TOP &lt;GO&gt; | WEI &lt;GO&gt; | GP &lt;GO&gt; BLOOMBERG PROFESSIONAL SYSTEM © 2026"} />
    </div>
  );
};
