"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  MessageCircle, 
  Send, 
  Sparkles, 
  Heart, 
  Flame, 
  DollarSign, 
  Smile, 
  Settings, 
  ShieldCheck,
  Zap
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ChatProps {
  isStandalone?: boolean;
}

export const RealTimeStreamChatInterfaceWebsite: React.FC<ChatProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [chatLog, setChatLog] = useState([
    { user: "NeonCyber99", badge: "VIP", color: "text-fuchsia-400", message: "THE SYNTH BASS DROP IS INSANE!! 🔥🔥", isSuper: false },
    { user: "QuantumDev", badge: "MOD", color: "text-emerald-400", message: "Welcome everyone to the live stream keynote!", isSuper: false },
    { user: "Alex_Aurel", badge: "$50", color: "text-amber-400", message: "Incredible visual design! Donated $50 for the open-source fund!", isSuper: true },
    { user: "HyperSpace_Fan", badge: "SUB", color: "text-cyan-400", message: "Let's goooo! Streaming from Tokyo 🚀", isSuper: false }
  ]);
  const [msgInput, setMsgInput] = useState("");
  const [slowMode, setSlowMode] = useState(false);

  useEffect(() => {
    const randomMessages = [
      { user: "VoxelRider", badge: "SUB", color: "text-purple-400", message: "Wicked audio fidelity on this broadcast!", isSuper: false },
      { user: "Sarah_T", badge: "MEMBER", color: "text-pink-400", message: "Loving the new interface paradigms ✨", isSuper: false },
      { user: "CodeArtisan", badge: "SUB", color: "text-lime-400", message: "Is the WebGPU code open-sourced?", isSuper: false }
    ];

    const interval = setInterval(() => {
      const nextMsg = randomMessages[Math.floor(Math.random() * randomMessages.length)];
      setChatLog(prev => [...prev.slice(-12), nextMsg]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setChatLog([...chatLog, { user: "CurrentUser", badge: "PRO", color: "text-cyan-300", message: msgInput, isSuper: false }]);
    setMsgInput("");
  };

  return (
    <div className={`relative min-h-screen bg-[#0e0f14] text-neutral-100 font-sans antialiased selection:bg-fuchsia-500 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="chat" isStandalone={isStandalone} />
      <div id="hero">
      {/* Stream Chat Header */}
      <header className="border-b border-neutral-800 bg-[#161720] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-fuchsia-500 to-rose-500 flex items-center justify-center font-bold text-white">
            <MessageCircle className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              STREAM.CHAT // LIVE EVENT BROADCAST
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono">24,190 CONCURRENT VIEWERS • LOW LATENCY</p>
          </div>
        </div>

        <button 
          onClick={() => setSlowMode(!slowMode)}
          className={`px-3 py-1 rounded text-xs font-mono font-bold transition-all ${
            slowMode ? "bg-amber-500 text-black" : "bg-neutral-800 text-neutral-400"
          }`}
        >
          SLOW MODE: {slowMode ? "ON (5s)" : "OFF"}
        </button>
      </header>

      {/* Chat Container */}
      <main className="max-w-4xl mx-auto p-4 sm:p-6">
        <div className="border border-neutral-800 bg-[#161720] rounded-2xl p-4 sm:p-6 flex flex-col justify-between min-h-[500px] shadow-2xl space-y-4">
          {/* Pinned Super-Chat Box */}
          <div className="bg-gradient-to-r from-amber-950/80 via-amber-900/60 to-neutral-900 border border-amber-500/50 p-3.5 rounded-xl flex items-center justify-between shadow-lg">
            <div className="flex items-center space-x-3">
              <span className="bg-amber-400 text-black font-black text-xs px-2 py-0.5 rounded font-mono">
                $50.00 SUPER CHAT
              </span>
              <span className="text-xs font-bold text-amber-200">Alex_Aurel: &ldquo;Incredible visual design! Donated $50!&rdquo;</span>
            </div>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>

          {/* Live Message Flow */}
          <div className="space-y-3 flex-1 overflow-y-auto pr-2 max-h-[380px]">
            {chatLog.map((chat, idx) => (
              <div key={idx} className={`p-2.5 rounded-lg flex items-start space-x-2.5 text-xs ${chat.isSuper ? "bg-amber-950/40 border border-amber-600/40" : "bg-neutral-900/40"}`}>
                <span className={`text-[10px] font-mono font-black px-1.5 py-0.5 rounded ${
                  chat.badge === "MOD" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" :
                  chat.badge === "VIP" ? "bg-fuchsia-950 text-fuchsia-400 border border-fuchsia-800" :
                  "bg-neutral-800 text-neutral-300"
                }`}>
                  {chat.badge}
                </span>
                <span className={`font-bold ${chat.color}`}>{chat.user}:</span>
                <span className="text-neutral-200 flex-1 leading-relaxed">{chat.message}</span>
              </div>
            ))}
          </div>

          {/* Post Message Input Bar */}
          <form onSubmit={handlePost} className="flex gap-2 pt-3 border-t border-neutral-800">
            <input
              type="text"
              placeholder="Send a message in live chat..."
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
              className="flex-1 bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-fuchsia-500"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-xs uppercase rounded-xl transition-all shadow-lg shadow-fuchsia-600/20 flex items-center space-x-1"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="chat" footerNote={"© 2026 STREAM.CHAT ENGINE // REAL-TIME WEBSOCKET MESH"} />
    </div>
  );
};
