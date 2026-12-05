"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Award, 
  BookOpen, 
  Mic, 
  TrendingUp, 
  Calendar, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  Star,
  Globe2,
  CheckCircle
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PersonalBrandProps {
  isStandalone?: boolean;
}

export const ExecutivePersonalBrandAdvisoryWebsite: React.FC<PersonalBrandProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [emailInput, setEmailInput] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const keynotes = [
    {
      title: "Navigating the Autonomous Era",
      venue: "World Economic Forum, Davos",
      year: "2026",
      audience: "2,400 C-Suite & Policy Leaders",
      tag: "KEYNOTE ADDRESS"
    },
    {
      title: "Capital Allocation in Radical Uncertainty",
      venue: "Milken Institute Global Conference",
      year: "2025",
      audience: "Institutional Sovereign Funds",
      tag: "PLENARY SESSION"
    },
    {
      title: "The Exponential Organization Blueprint",
      venue: "MIT Sloan Leadership Summit",
      year: "2025",
      audience: "Fortune 100 Executives",
      tag: "MASTERCLASS"
    }
  ];

  const publications = [
    { title: "Exponential Governance (2025)", publisher: "Harvard Business Review Press", status: "NYT Bestseller" },
    { title: "The Sovereign Enterprise (2023)", publisher: "Penguin Business", status: "FT Best Book of the Year" }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setIsSubscribed(true);
    setEmailInput("");
  };

  return (
    <div className={`relative min-h-screen bg-[#faf8f5] text-[#1c1917] font-serif antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="personal-brand" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Advisory Masthead */}
      <header className="border-b border-[#e7e5e4] bg-[#faf8f5]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-[#1c1917] text-[#faf8f5] flex items-center justify-center font-bold text-xs tracking-wider">
            DR
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest uppercase font-sans text-[#1c1917]">
              DR. DIANA RADCLIFFE
            </h1>
            <p className="text-[10px] text-[#78716c] font-sans uppercase tracking-wider">EXECUTIVE BOARD ADVISOR &amp; AUTHOR</p>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-xs font-sans uppercase tracking-wider text-[#78716c]">
          <span className="hover:text-black cursor-pointer">Advisory</span>
          <span className="hover:text-black cursor-pointer">Keynotes</span>
          <span className="hover:text-black cursor-pointer">Publications</span>
          <span className="hover:text-black cursor-pointer">Insights</span>
        </div>

        <button className="px-4 py-2 bg-[#1c1917] hover:bg-[#292524] text-[#faf8f5] font-sans text-xs uppercase tracking-wider rounded transition-all">
          BOOK INQUIRY
        </button>
      </header>

      {/* Hero Thought Leadership Banner */}
      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-24 border-b border-[#e7e5e4]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="text-xs font-sans uppercase tracking-widest text-[#d97706] font-bold">
              STRATEGIC ADVISOR TO FORTUNE 50 BOARDS
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif text-[#1c1917] tracking-tight leading-[1.12]">
              Shaping board governance, artificial intelligence strategy, and enterprise capital resilience.
            </h2>
            <p className="text-base sm:text-lg text-[#57534e] font-sans font-light leading-relaxed max-w-2xl">
              Dr. Diana Radcliffe advises global executive leadership teams on navigating geopolitical shifts, scaling sovereign technological moats, and engineering durable compounding growth.
            </p>

            <div className="pt-4 flex flex-wrap gap-8 font-sans text-xs text-[#78716c]">
              <div>
                <span className="text-2xl font-serif font-bold text-[#1c1917] block">$180B+</span>
                M&amp;A Capital Advised
              </div>
              <div>
                <span className="text-2xl font-serif font-bold text-[#1c1917] block">42</span>
                Global Keynotes Delivered
              </div>
              <div>
                <span className="text-2xl font-serif font-bold text-[#1c1917] block">2x</span>
                New York Times Bestseller
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="border border-[#e7e5e4] bg-white p-6 shadow-md rounded space-y-4">
              <div className="text-xs font-sans font-bold uppercase tracking-wider text-[#78716c] pb-2 border-b border-[#f5f5f4]">
                BOARD APPOINTMENTS &amp; CREDENTIALS
              </div>
              <ul className="space-y-2.5 font-sans text-xs text-[#44403c]">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Independent Director, Helios Energy Group</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Senior Fellow, Oxford Martin School</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Former Partner, McKinsey Global Strategy</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Keynotes & Speeches */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-b border-[#e7e5e4] space-y-8">
        <div>
          <span className="text-xs font-sans uppercase tracking-widest text-[#78716c]">ORATORY</span>
          <h3 className="text-2xl sm:text-3xl font-serif text-[#1c1917] mt-1">Keynote Addresses</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {keynotes.map((kn, idx) => (
            <div key={idx} className="p-6 border border-[#e7e5e4] bg-white rounded shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#d97706] bg-amber-50 px-2.5 py-0.5 rounded border border-amber-200 inline-block">
                  {kn.tag}
                </span>
                <h4 className="text-lg font-serif font-bold text-[#1c1917]">{kn.title}</h4>
                <p className="text-xs font-sans text-[#57534e]">{kn.venue} ({kn.year})</p>
              </div>
              <div className="pt-3 border-t border-[#f5f5f4] text-xs font-sans text-[#78716c]">
                Audience: {kn.audience}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Publications */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-b border-[#e7e5e4] space-y-8">
        <div>
          <span className="text-xs font-sans uppercase tracking-widest text-[#78716c]">LITERATURE</span>
          <h3 className="text-2xl sm:text-3xl font-serif text-[#1c1917] mt-1">Bestselling Books</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {publications.map((book, idx) => (
            <div key={idx} className="p-6 border border-[#e7e5e4] bg-white rounded shadow-sm flex items-start space-x-4">
              <BookOpen className="w-8 h-8 text-[#d97706] shrink-0 mt-1" />
              <div className="space-y-1">
                <span className="text-xs font-sans text-emerald-700 font-bold uppercase tracking-wider">{book.status}</span>
                <h4 className="text-xl font-serif font-bold text-[#1c1917]">{book.title}</h4>
                <p className="text-xs font-sans text-[#78716c]">{book.publisher}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="max-w-3xl mx-auto px-6 py-16 text-center space-y-6">
        <h3 className="text-3xl font-serif text-[#1c1917]">The Executive Dispatch</h3>
        <p className="text-sm font-sans text-[#57534e] max-w-lg mx-auto">
          Bi-weekly geopolitical intelligence, frontier technology synthesis, and board strategy delivered to 45,000+ senior leaders.
        </p>

        {isSubscribed ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-sans rounded">
            ✓ Thank you for subscribing. The latest executive briefing has been sent.
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter corporate email..."
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-white border border-[#d6d3d1] text-xs font-sans rounded focus:outline-none focus:border-[#1c1917]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#1c1917] text-[#faf8f5] text-xs font-sans font-bold uppercase tracking-wider rounded hover:bg-[#292524] transition-all"
            >
              JOIN
            </button>
          </form>
        )}
      </section>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="personal-brand" footerNote={"© 2026 DR. DIANA RADCLIFFE ADVISORY LLC // LONDON • NEW YORK • GENEVA"} />
    </div>
  );
};
