import React, { useState } from "react";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface GlassPricingProps {
  onSelectPlan: () => void;
}

export const GlassPricing: React.FC<GlassPricingProps> = ({ onSelectPlan }) => {
  const { isMobileView } = useViewport();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  const plans = [
    {
      name: "Standard Glass",
      badge: "Free Exploration",
      price: billingCycle === "annual" ? "$0" : "$0",
      period: "forever",
      description: "Ideal for individual developers discovering glass tokens and design recipes.",
      features: [
        "Full Glassmorphism AI Recipe",
        "React + Tailwind component source",
        "Access to Live Optical Lab",
        "Public community support",
      ],
      isPopular: false,
      buttonText: "Get Free Blueprint",
    },
    {
      name: "Neural Pro Studio",
      badge: "Recommended",
      price: billingCycle === "annual" ? "$24" : "$29",
      period: "per seat / mo",
      description: "For teams engineering multi-layered ambient applications and spatial dashboards.",
      features: [
        "Everything in Standard",
        "Figma token sync & token exporter",
        "Advanced GLSL optical shaders",
        "Dynamic blur performance profiler",
        "Commercial production license",
      ],
      isPopular: true,
      buttonText: "Deploy Studio Suite",
    },
    {
      name: "Enterprise Continuum",
      badge: "Custom Architecture",
      price: billingCycle === "annual" ? "$89" : "$99",
      period: "per seat / mo",
      description: "Dedicated optical styling architecture for mission-critical software systems.",
      features: [
        "Everything in Pro Studio",
        "Custom design system consulting",
        "Hardware-accelerated shader tuning",
        "Dedicated architect SLA",
        "SOC2 compliant token pipeline",
      ],
      isPopular: false,
      buttonText: "Contact Architecture Team",
    },
  ];

  return (
    <section id="pricing" className="px-4 sm:px-6 max-w-7xl mx-auto pt-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
          Transparent Tiers
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
          Deploy optical elegance at scale
        </h2>
        <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
          Predictable access for individual creators and global design engineering teams.
        </p>

        {/* Billing toggle */}
        <div className="mt-8 inline-flex flex-wrap justify-center max-w-full items-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-white/[0.05] backdrop-blur-xl border border-white/10">
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all ${
              billingCycle === "monthly"
                ? "bg-white/20 text-white shadow-sm border border-white/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle("annual")}
            className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
              billingCycle === "annual"
                ? "bg-white/20 text-white shadow-sm border border-white/20"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span>Annual Billing</span>
            <span className="px-1.5 py-0.2 rounded-full bg-cyan-400/20 text-cyan-300 text-[10px] border border-cyan-400/30">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className={`grid gap-6 sm:gap-8 items-stretch ${isMobileView ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-3"}`}>
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`relative ${isMobileView ? "p-5" : "p-8"} rounded-3xl backdrop-blur-2xl flex flex-col justify-between text-left transition-all duration-300 min-w-0 ${
              plan.isPopular
                ? "bg-white/[0.08] border-2 border-cyan-400/50 shadow-[0_20px_50px_rgba(6,182,212,0.2),inset_0_1px_0_0_rgba(255,255,255,0.4)] lg:-translate-y-2"
                : "bg-white/[0.04] border border-white/12 shadow-[0_12px_36px_rgba(0,0,0,0.35),inset_0_1px_0_0_rgba(255,255,255,0.2)] hover:bg-white/[0.07] hover:border-white/20"
            }`}
          >
            {plan.isPopular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.5)] border border-cyan-300/40 flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" />
                <span>Recommended System</span>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white tracking-tight">{plan.name}</h3>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-white/10 text-slate-300 border border-white/10">
                  {plan.badge}
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-black font-mono text-white">
                  {plan.price}
                </span>
                <span className="text-xs text-slate-400 font-mono">/{plan.period}</span>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                {plan.description}
              </p>

              <div className="my-6 pt-6 border-t border-white/10 space-y-3">
                {plan.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-200">
                    <div className="w-4 h-4 rounded-full bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-cyan-300" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={onSelectPlan}
              className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                plan.isPopular
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-[0.98]"
                  : "bg-white/10 hover:bg-white/20 border border-white/20 text-white"
              }`}
            >
              <span>{plan.buttonText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
