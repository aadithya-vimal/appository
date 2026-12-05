"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Sparkles, 
  CreditCard, 
  ArrowUpRight, 
  Sliders, 
  Zap, 
  Lock, 
  Check, 
  ShoppingBag,
  BarChart3,
  Flame
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CreatorEconomyProps {
  isStandalone?: boolean;
}

export const CreatorEconomyMonetizationEngineWebsite: React.FC<CreatorEconomyProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [subscribers, setSubscribers] = useState(2500);
  const [tierPrice, setTierPrice] = useState(15);
  const [activeTab, setActiveTab] = useState<"tiers" | "products" | "analytics">("tiers");

  const monthlyGross = subscribers * tierPrice;
  const annualGross = monthlyGross * 12;

  const tiers = [
    {
      name: "Supporter Core",
      price: "$5/mo",
      members: "1,240 Members",
      perks: ["Ad-free weekly podcast feed", "Community Discord access", "Monthly digital wallpapers", "Direct Q&A voting"]
    },
    {
      name: "Pro Insider",
      price: "$15/mo",
      members: "890 Members",
      popular: true,
      perks: ["All Supporter perks", "Behind-the-scenes production logs", "Raw project files & stems", "Monthly group live stream", "Early ticket access"]
    },
    {
      name: "VIP Patron Circle",
      price: "$50/mo",
      members: "140 Members",
      perks: ["All Pro Insider perks", "1-on-1 quarterly advisory call", "Physical annual merchandise box", "Producer credits on all films"]
    }
  ];

  const digitalDrops = [
    { title: "Cinematic Film Emulation LUT Pack 2026", price: "$49", sales: "2,140 copies", revenue: "$104,860" },
    { title: "Modular Synthesizer Sample Vault (Vol. 3)", price: "$35", sales: "1,680 copies", revenue: "$58,800" },
    { title: "Notion Creator Operating System Template", price: "$29", sales: "3,890 copies", revenue: "$112,810" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#0b0c10] text-neutral-100 font-sans antialiased selection:bg-rose-500 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="creator-economy" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Navigation */}
      <header className="border-b border-neutral-800 bg-[#0b0c10]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center font-black text-black text-sm">
            ✦
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              NEXUS CREATOR ENGINE
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono">ALL-IN-ONE SOVEREIGN AUDIENCE MONETIZATION</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {(["tiers", "products", "analytics"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all ${
                activeTab === tab
                  ? "bg-rose-500 text-white font-bold shadow-lg shadow-rose-500/20"
                  : "text-neutral-400 hover:text-white bg-neutral-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Creator Revenue Simulator Banner */}
        <section className="rounded-2xl border border-neutral-800 bg-gradient-to-b from-neutral-900/60 to-neutral-950 p-6 lg:p-10 shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-rose-400 font-semibold flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>INTERACTIVE REVENUE SIMULATOR</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white mt-1">
                Your Audience. Your Sovereign Income.
              </h2>
            </div>

            <div className="text-right bg-neutral-900 border border-neutral-800 p-4 rounded-xl">
              <span className="text-[10px] font-mono uppercase text-neutral-400">ESTIMATED ANNUAL RUN RATE</span>
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono mt-0.5">
                ${annualGross.toLocaleString()}
              </div>
              <span className="text-xs font-mono text-neutral-400">(${monthlyGross.toLocaleString()} / month)</span>
            </div>
          </div>

          {/* Interactive Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-neutral-800 text-xs font-mono">
            <div className="space-y-2">
              <div className="flex justify-between text-neutral-300">
                <span>PAID MEMBERS:</span>
                <span className="text-rose-400 font-bold">{subscribers.toLocaleString()} Supporters</span>
              </div>
              <input
                type="range"
                min="100"
                max="20000"
                step="100"
                value={subscribers}
                onChange={(e) => setSubscribers(Number(e.target.value))}
                className="w-full accent-rose-500 bg-neutral-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-neutral-300">
                <span>AVERAGE MONTHLY TIER:</span>
                <span className="text-amber-400 font-bold">${tierPrice} / month</span>
              </div>
              <input
                type="range"
                min="3"
                max="100"
                step="1"
                value={tierPrice}
                onChange={(e) => setTierPrice(Number(e.target.value))}
                className="w-full accent-amber-400 bg-neutral-800 h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Membership Tiers Grid */}
        {activeTab === "tiers" && (
          <section className="space-y-6">
            <div className="flex justify-between items-end border-b border-neutral-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">Membership Tiers</h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">RECURRING REVENUE TIERS</p>
              </div>
              <span className="text-xs font-mono text-neutral-500">3 TIERS ACTIVE</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border flex flex-col justify-between transition-all ${
                    tier.popular
                      ? "bg-neutral-900 border-rose-500 shadow-2xl shadow-rose-500/10 ring-1 ring-rose-500/40"
                      : "bg-neutral-950 border-neutral-800"
                  }`}
                >
                  <div className="space-y-4">
                    {tier.popular && (
                      <span className="text-[10px] font-mono uppercase tracking-widest bg-rose-500 text-white font-bold px-2.5 py-0.5 rounded-full inline-block">
                        MOST POPULAR
                      </span>
                    )}
                    <div>
                      <h4 className="text-lg font-bold text-white">{tier.name}</h4>
                      <div className="text-2xl font-black font-mono text-white mt-1">{tier.price}</div>
                      <span className="text-xs font-mono text-neutral-500">{tier.members}</span>
                    </div>

                    <ul className="space-y-2.5 pt-4 border-t border-neutral-800 text-xs text-neutral-300">
                      {tier.perks.map((perk, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <Check className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="w-full mt-6 py-2.5 rounded-lg bg-neutral-800 hover:bg-rose-500 hover:text-white text-neutral-200 font-mono text-xs font-bold uppercase transition-all">
                    JOIN TIER
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Digital Products Store */}
        {activeTab === "products" && (
          <section className="space-y-6">
            <div className="flex justify-between items-end border-b border-neutral-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">Digital Product Drops</h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">DIRECT-TO-FAN DIGITAL ASSETS</p>
              </div>
              <span className="text-xs font-mono text-neutral-500">3 ASSETS LISTED</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {digitalDrops.map((drop, idx) => (
                <div key={idx} className="p-6 rounded-2xl border border-neutral-800 bg-neutral-950 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <ShoppingBag className="w-6 h-6 text-amber-400" />
                    <h4 className="text-base font-bold text-white">{drop.title}</h4>
                    <div className="text-xl font-black font-mono text-emerald-400">{drop.price}</div>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 text-xs font-mono text-neutral-400 flex justify-between">
                    <span>{drop.sales} sold</span>
                    <span className="text-white font-bold">{drop.revenue} gross</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Analytics Breakdown */}
        {activeTab === "analytics" && (
          <section className="p-6 rounded-2xl border border-neutral-800 bg-neutral-950 space-y-6">
            <h3 className="text-xl font-bold text-white">Audience Growth &amp; Retention</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 bg-neutral-900 rounded-lg border border-neutral-800">
                <span className="text-neutral-500 uppercase">MONTHLY RECURRING REVENUE</span>
                <div className="text-2xl font-bold text-emerald-400 mt-1">$37,500</div>
                <span className="text-emerald-500 text-[10px]">+14.2% this month</span>
              </div>
              <div className="p-4 bg-neutral-900 rounded-lg border border-neutral-800">
                <span className="text-neutral-500 uppercase">CHURN RATE</span>
                <div className="text-2xl font-bold text-white mt-1">1.8%</div>
                <span className="text-neutral-400 text-[10px]">Top 5% creator benchmark</span>
              </div>
              <div className="p-4 bg-neutral-900 rounded-lg border border-neutral-800">
                <span className="text-neutral-500 uppercase">NET PAYOUT SPEED</span>
                <div className="text-2xl font-bold text-cyan-400 mt-1">Instant</div>
                <span className="text-neutral-400 text-[10px]">Direct Stripe &amp; Crypto</span>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="creator-economy" footerNote={"© 2026 NEXUS CREATOR ENGINE INC. // POWERING INDEPENDENT CREATIVE SOVEREIGNTY"} />
    </div>
  );
};
