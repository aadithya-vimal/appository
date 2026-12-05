"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { MessageSquare, Send, Bot, User, Sparkles, RefreshCw, Paperclip, CornerDownLeft } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const NaturalLanguageDiscourseConversationFirstWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am your conversational operating interface. What would you like to accomplish today?' },
    { role: 'user', text: 'Analyze last quarter customer churn and generate a prioritized mitigation roadmap.' },
    { role: 'assistant', text: 'Analysis complete. Churn decreased by 4.2% in enterprise cohorts, but SME drop-off occurred during onboarding week 2. Here is your 3-step action roadmap.' }
  ]);
  const [inputVal, setInputVal] = useState('');

  const handleSend = () => {
    if (!inputVal.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: inputVal }, { role: 'assistant', text: `Processing: "${inputVal}" with multi-step reasoning.` }]);
    setInputVal('');
  };

  return (
    <div className={`relative min-h-screen bg-[#0F1117] text-[#E6EAF2] font-sans selection:bg-[#3B82F6] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="conversation-first" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-[#212638] bg-[#141824] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white">CONVERSATION-FIRST OS</h1>
            <p className="text-xs text-slate-400">Pure Dialogue-Driven Task Execution</p>
          </div>
        </div>

        <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-3 py-1 rounded-full">
          Discourse Engine Active
        </span>
      </header>

      {/* Main Dialogue Thread */}
      <main className="max-w-4xl mx-auto px-6 py-8 flex flex-col justify-between min-h-[calc(100vh-140px)]">
        <div className="space-y-6 pb-6">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 max-w-2xl ${m.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white ${m.role === 'user' ? 'bg-indigo-600' : 'bg-blue-600'}`}>
                {m.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-[#1C2233] border border-[#2B344C] text-slate-200'}`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <div className="bg-[#141824] border border-[#2B344C] rounded-2xl p-2 shadow-2xl flex items-center gap-2">
          <input
            type="text"
            placeholder="Type your instruction or inquiry in natural language..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-transparent px-4 py-2 text-sm text-white focus:outline-none"
          />
          <button
            onClick={handleSend}
            className="p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-md active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="conversation-first" />
    </div>
  );
};

export default NaturalLanguageDiscourseConversationFirstWebsite;
