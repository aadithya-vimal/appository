"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { CheckCircle, Users, TrendingUp, Shield, ArrowRight, Zap } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PremiumSaaSWebsiteProps {
  isStandalone?: boolean;
}

export const PremiumSaaSWebsite: React.FC<PremiumSaaSWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [annual, setAnnual] = useState(true);

  const plans = [
    { name: "Starter", price: annual ? 29 : 39, features: ["5 seats", "10GB storage", "Basic analytics", "Email support"] },
    { name: "Growth", price: annual ? 79 : 99, features: ["25 seats", "100GB storage", "Advanced analytics", "Priority support", "API access"], highlight: true },
    { name: "Enterprise", price: annual ? 199 : 249, features: ["Unlimited seats", "1TB storage", "Custom analytics", "Dedicated CSM", "SLA guarantee"] }
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#0A0B0F] text-white font-sans selection:bg-[#6366F1] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="premium-saas" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="text-center space-y-4 pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 text-[#A5B4FC] text-xs font-mono uppercase tracking-widest">
            <Zap className="w-3 h-3" />
            TRUSTED BY 12,000+ TEAMS
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
            Ship faster with <span className="text-[#6366F1]">StreamLine</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            The all-in-one platform for modern product teams. Workflow automation, analytics, and collaboration in one elegant interface.
          </p>
        </header>

        {/* Billing toggle */}
        <div className="flex justify-center items-center gap-3 text-sm">
          <span className={annual ? "text-white" : "text-slate-500"}>Annual</span>
          <button onClick={() => setAnnual(a => !a)} className={`relative w-12 h-6 rounded-full transition-colors ${annual ? "bg-[#6366F1]" : "bg-slate-700"}`}>
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${annual ? "left-1" : "left-7"}`} />
          </button>
          <span className={!annual ? "text-white" : "text-slate-500"}>Monthly</span>
          {annual && <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">SAVE 25%</span>}
        </div>

        {/* Pricing cards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {plans.map(plan => (
            <div key={plan.name} className={`p-6 rounded-2xl space-y-4 ${plan.highlight ? "bg-[#6366F1] border-2 border-[#6366F1] shadow-lg shadow-indigo-500/30 scale-105" : "bg-[#111318] border border-slate-800"}`}>
              <div>
                <h3 className="font-bold text-lg">{plan.name}</h3>
                <div className="text-3xl font-extrabold mt-1">${plan.price}<span className="text-sm font-normal opacity-70">/mo</span></div>
              </div>
              <ul className="space-y-2 text-sm">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs opacity-80">
                    <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-2.5 rounded-xl text-sm font-bold transition-colors ${plan.highlight ? "bg-white text-[#6366F1] hover:bg-slate-100" : "bg-slate-800 hover:bg-slate-700 text-white"}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="premium-saas" />
    </div>
  );
};
