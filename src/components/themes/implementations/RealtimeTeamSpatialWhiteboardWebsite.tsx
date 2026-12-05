"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  PenTool, 
  StickyNote, 
  Sparkles, 
  Smile, 
  Share2, 
  Plus, 
  Users, 
  Heart,
  Flame,
  ThumbsUp
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface WhiteboardProps {
  isStandalone?: boolean;
}

export const RealtimeTeamSpatialWhiteboardWebsite: React.FC<WhiteboardProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [notes, setNotes] = useState([
    { id: 1, text: "Zero-latency WebGPU spatial shaders", author: "Maya", color: "bg-amber-100 text-amber-900 border-amber-300", votes: 8 },
    { id: 2, text: "Haptic feedback for spatial drag interactions", author: "Arthur", color: "bg-purple-100 text-purple-900 border-purple-300", votes: 12 },
    { id: 3, text: "Open-source the design tokens repository", author: "Kenji", color: "bg-emerald-100 text-emerald-900 border-emerald-300", votes: 5 }
  ]);
  const [newNoteText, setNewNoteText] = useState("");

  const addNote = () => {
    if (!newNoteText.trim()) return;
    setNotes([
      ...notes,
      { id: Date.now(), text: newNoteText, author: "Me", color: "bg-cyan-100 text-cyan-900 border-cyan-300", votes: 1 }
    ]);
    setNewNoteText("");
  };

  const voteNote = (id: number) => {
    setNotes(notes.map(n => n.id === id ? { ...n, votes: n.votes + 1 } : n));
  };

  return (
    <div className={`relative min-h-screen bg-[#fafafa] text-neutral-900 font-sans antialiased selection:bg-amber-400 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="whiteboard" isStandalone={isStandalone} />
      <div id="hero">
      {/* Whiteboard Header */}
      <header className="border-b border-neutral-300 bg-white/90 backdrop-blur px-6 py-3 flex flex-wrap gap-2 items-center justify-between ">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-amber-400 text-black flex items-center justify-center font-bold">
            <StickyNote className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-neutral-900">
              MURAL.SPACE // REALTIME WHITEBOARD
            </h1>
            <p className="text-[10px] text-neutral-500 font-mono">Q3 STRATEGY &amp; ARCHITECTURE BRAINSTORM</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Add a new idea stickie..."
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            className="px-3 py-1.5 bg-neutral-100 border border-neutral-300 rounded-lg text-xs focus:outline-none focus:border-amber-500"
          />
          <button
            onClick={addNote}
            className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-black font-bold text-xs uppercase rounded-lg flex items-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>STICK NOTE</span>
          </button>
        </div>
      </header>

      {/* Main Grid Canvas with Post-Its */}
      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="p-8 border-2 border-dashed border-neutral-300 rounded-2xl min-h-[460px] bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative shadow-inner">
          {notes.map((note) => (
            <div
              key={note.id}
              className={`p-6 rounded-2xl border-2 shadow-lg flex flex-col justify-between min-h-[160px] transition-transform hover:scale-105 ${note.color}`}
            >
              <p className="text-sm font-medium leading-relaxed font-sans">
                {note.text}
              </p>

              <div className="flex justify-between items-center pt-4 border-t border-black/10 text-xs font-mono">
                <span className="opacity-75">By {note.author}</span>
                <button
                  onClick={() => voteNote(note.id)}
                  className="px-2.5 py-1 bg-white/70 hover:bg-white rounded-full border border-black/10 font-bold flex items-center space-x-1"
                >
                  <ThumbsUp className="w-3 h-3 text-amber-700" />
                  <span>{note.votes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="whiteboard" footerNote={"© 2026 MURAL.SPACE WHITEBOARD ENGINE // REALTIME MULTI-USER CRDT SYNC"} />
    </div>
  );
};
