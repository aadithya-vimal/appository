"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { CheckCircle2, Circle, ArrowRight, Sparkles, Plus } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const LightMinimalWebWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [todos, setTodos] = useState([
    { id: 1, text: "Finalize vector icon grid optical balance", done: true },
    { id: 2, text: "Refine spring animation physics for modal dismiss", done: false },
    { id: 3, text: "Publish design system token release v4.2", done: false },
  ]);

  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FAFAFA] text-[#18181B] font-sans selection:bg-[#E4E4E7] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="light-minimal" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#E4E4E7] rounded-3xl bg-white p-8 sm:p-14 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#71717A] border-b border-[#F4F4F5] pb-3">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
              PROJECT INBOX // TODAY'S FOCUS
            </span>
            <span className="text-[#2563EB] font-bold">3 ACTIVE TASKS</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-semibold tracking-tight text-[#18181B] leading-none">
            Clarity &amp;<br /><span className="text-[#71717A]">Thoughtful Flow</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#71717A] max-w-lg leading-relaxed font-light">
            Every pixel serving intention. Delicate typography, graceful spring physics, whisper-quiet borders, and an environment designed to foster peaceful creative execution.
          </p>
        </header>

        {/* Minimal Task Checkbox Stream */}
        <div className="border border-[#E4E4E7] rounded-3xl bg-white p-8 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#A1A1AA] border-b border-[#F4F4F5] pb-3">
            <span>TODAY'S EXECUTION LIST</span>
            <span>CLICK CIRCLE TO TOGGLE</span>
          </div>

          <div className="space-y-3">
            {todos.map((todo) => (
              <button
                key={todo.id}
                onClick={() => toggleTodo(todo.id)}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-[#FBFBFB] border border-[#E4E4E7] hover:border-[#2563EB] transition-all text-left"
              >
                {todo.done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-neutral-300 shrink-0 hover:text-[#2563EB]" />
                )}
                <span className={`text-sm ${todo.done ? "line-through text-neutral-400" : "text-neutral-800"}`}>
                  {todo.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="light-minimal" footerNote={"THINGS 3 INTERACTION AESTHETICS // NATIVE MAC & IOS FRICTIONLESS KEYBOARD DRIVEN"} />
    </div>
  );
};
