"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Smartphone, LayoutGrid, CheckCircle2, TrendingUp, Layers, Users, Zap, ArrowRight } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const FlatDesignResponsiveCards2010sSaaSWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [activePlan, setActivePlan] = useState<'startup' | 'growth' | 'enterprise'>('growth');
  const [activeTab, setActiveTab] = useState<'analytics' | 'team' | 'integrations'>('analytics');

  return (
    <div className={`relative min-h-screen bg-[#F4F5F7] text-[#172B4D] font-sans selection:bg-[#0052CC] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="2010s" isStandalone={isStandalone} />
      <div id="hero">
      {/* Flat Clean 2010s SaaS Header */}
      <header className="bg-white border-b border-[#DFE1E6] shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0052CC] flex items-center justify-center text-white font-black text-lg">
              F
            </div>
            <span className="font-extrabold text-xl tracking-tight text-[#091E42]">FlatScale.io</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#5E6C84]">
            <a href="#" className="text-[#0052CC] hover:text-[#0747A6]">Platform</a>
            <a href="#" className="hover:text-[#172B4D]">Solutions</a>
            <a href="#" className="hover:text-[#172B4D]">Pricing</a>
            <a href="#" className="hover:text-[#172B4D]">Documentation</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-bold text-[#0052CC] hover:bg-[#EBECF0] rounded-lg transition-colors">
              Log in
            </button>
            <button className="px-4 py-2 text-sm font-bold text-white bg-[#0052CC] hover:bg-[#0747A6] rounded-lg transition-colors shadow-sm">
              Start Free Trial
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white border-b border-[#DFE1E6] py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#DEEBFF] text-[#0747A6] rounded-full text-xs font-bold">
            <Zap className="w-3.5 h-3.5 fill-current" /> Flat Design 2.0 &bull; Responsive Grid &bull; 2015 SaaS
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#091E42] leading-tight">
            The Modern Dashboard for Agile Product Teams
          </h1>
          <p className="text-base md:text-lg text-[#5E6C84] leading-relaxed">
            Eliminate skeuomorphic clutter with clean typography, high-contrast flat cards, mobile-first responsiveness, and vector illustrations.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
            <input
              type="email"
              placeholder="Enter your work email..."
              className="px-4 py-3 rounded-lg border border-[#DFE1E6] text-sm focus:outline-none focus:border-[#0052CC] w-full max-w-full sm:w-72"
            />
            <button className="px-6 py-3 bg-[#36B37E] hover:bg-[#2E9B6C] text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all">
              Get Started Free <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Flat Cards Feature Grid */}
      <main className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#DFE1E6] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-[#FFAB00]/20 flex items-center justify-center text-[#FF8B00] mb-4">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#091E42] mb-2">Bootstrap 3.0 Grid</h3>
            <p className="text-sm text-[#5E6C84] leading-relaxed">
              12-column flexbox fluid containers delivering consistent 320px to 1200px responsive parity across smartphones, tablets, and Retina displays.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E6] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-[#00B8D9]/20 flex items-center justify-center text-[#00A3BF] mb-4">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#091E42] mb-2">Flat Analytics Widgets</h3>
            <p className="text-sm text-[#5E6C84] leading-relaxed">
              Vibrant solid pastel metric cards, zero bevel drop shadows, and clean SVG sparklines tracking daily active users and MRR metrics.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E6] rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-[#6554C0]/20 flex items-center justify-center text-[#5243AA] mb-4">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#091E42] mb-2">Material Design FAB</h3>
            <p className="text-sm text-[#5E6C84] leading-relaxed">
              Subtle elevation states, ripple click feedback, floating action buttons, and Roboto font geometry inspired by Android Lollipop.
            </p>
          </div>
        </div>

        {/* Pricing Matrix */}
        <section className="bg-white border border-[#DFE1E6] rounded-2xl p-8 shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl font-bold text-[#091E42]">Transparent Flat SaaS Pricing</h2>
            <p className="text-sm text-[#5E6C84] mt-1">Simple monthly billing with zero lock-in contracts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { id: 'startup', name: 'Starter', price: '$29', desc: 'Up to 5 team members with standard reporting.' },
              { id: 'growth', name: 'Growth', price: '$79', desc: 'Unlimited projects, custom webhooks, and priority SLA.' },
              { id: 'enterprise', name: 'Enterprise', price: '$199', desc: 'SSO SAML, dedicated account manager, 99.99% uptime.' }
            ].map(plan => (
              <div
                key={plan.id}
                onClick={() => setActivePlan(plan.id as any)}
                className={`cursor-pointer rounded-xl p-6 border-2 transition-all ${
                  activePlan === plan.id
                    ? 'border-[#0052CC] bg-[#F4F5F7] shadow-md'
                    : 'border-[#DFE1E6] bg-white hover:border-[#B3BAC5]'
                }`}
              >
                <h4 className="font-bold text-base text-[#091E42]">{plan.name}</h4>
                <div className="text-3xl font-extrabold text-[#091E42] my-2">
                  {plan.price}<span className="text-xs font-semibold text-[#5E6C84]">/month</span>
                </div>
                <p className="text-xs text-[#5E6C84] mb-4">{plan.desc}</p>
                <div className="flex items-center gap-1.5 text-xs text-[#36B37E] font-bold">
                  <CheckCircle2 className="w-4 h-4" /> All core integrations included
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="2010s" footerNote={"© 2015 FlatScale Technologies Inc. · Silicon Valley, CA Terms · Privacy Policy · Status · API Docs"} />
    </div>
  );
};

export default FlatDesignResponsiveCards2010sSaaSWebsite;
