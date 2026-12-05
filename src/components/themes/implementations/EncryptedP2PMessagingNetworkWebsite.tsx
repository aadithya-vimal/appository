"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  MessageSquare, 
  ShieldCheck, 
  Send, 
  Lock, 
  Clock, 
  UserCheck, 
  KeyRound, 
  Sparkles,
  Phone,
  Video
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MessagingProps {
  isStandalone?: boolean;
}

export const EncryptedP2PMessagingNetworkWebsite: React.FC<MessagingProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeContact, setActiveContact] = useState(0);
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([
    { sender: "Elena Vance", time: "14:22", text: "The quantum key distribution keys have been rotated successfully." },
    { sender: "Me", time: "14:23", text: "Confirmed. Verify our SHA-256 identity fingerprint on your enclave." },
    { sender: "Elena Vance", time: "14:25", text: "Fingerprint verified: 8f9c 0e2a 44b1 77a0." }
  ]);

  const contacts = [
    { name: "Elena Vance (Kinetix)", status: "ONLINE", verified: true, unread: 0 },
    { name: "Marcus Thorne (Audit)", status: "IDLE", verified: true, unread: 2 },
    { name: "Dr. Kenji Sato", status: "ENCRYPTED NODE", verified: true, unread: 0 }
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    setMessages([...messages, { sender: "Me", time: "14:26", text: inputMessage }]);
    setInputMessage("");
  };

  return (
    <div className={`relative min-h-screen bg-[#0c0e14] text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="messaging" isStandalone={isStandalone} />
      <div id="hero">
      {/* Messaging Header */}
      <header className="border-b border-slate-800 bg-[#141824] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-cyan-500 text-black flex items-center justify-center font-bold">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              AEGIS // ZERO-KNOWLEDGE P2P MESSENGER
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">END-TO-END DOUBLE RATCHET PROTOCOL</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-3 py-1 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>FINGERPRINT VERIFIED</span>
        </div>
      </header>

      {/* Main Messaging Interface Split */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[540px]">
        {/* Contacts Sidebar */}
        <aside className="lg:col-span-4 border border-slate-800 bg-[#141824] rounded-2xl p-4 space-y-4 shadow-xl">
          <div className="text-xs font-bold font-mono text-slate-400 uppercase border-b border-slate-800 pb-2">
            Secure Channels ({contacts.length})
          </div>

          <div className="space-y-2">
            {contacts.map((c, idx) => (
              <div
                key={idx}
                onClick={() => setActiveContact(idx)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  activeContact === idx
                    ? "bg-slate-800 border-cyan-500 shadow-md ring-1 ring-cyan-500/40"
                    : "bg-slate-900/40 border-slate-800/80 hover:bg-slate-800/40"
                }`}
              >
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-white">{c.name}</h4>
                  <span className="text-[9px] font-mono text-emerald-400">{c.status}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Chat Thread */}
        <section className="lg:col-span-8 border border-slate-800 bg-[#141824] rounded-2xl p-6 flex flex-col justify-between shadow-2xl space-y-4">
          {/* Thread Header */}
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white">{contacts[activeContact].name}</h3>
              <p className="text-[10px] text-slate-400 font-mono">E2E RATIO: SECURE • IDENTITY: 0x8F9C...0E2A</p>
            </div>
            <div className="flex space-x-2 text-slate-400">
              <Phone className="w-4 h-4 hover:text-white cursor-pointer" />
              <Video className="w-4 h-4 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Messages Feed */}
          <div className="space-y-3 flex-1 overflow-y-auto pr-1">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex flex-col ${m.sender === "Me" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-sm text-xs leading-relaxed ${
                    m.sender === "Me"
                      ? "bg-cyan-600 text-white rounded-br-none"
                      : "bg-slate-800 text-slate-100 rounded-bl-none border border-slate-700"
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9px] font-mono text-slate-500 mt-1">{m.time}</span>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <form onSubmit={handleSend} className="flex gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              placeholder="Type an encrypted message..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase rounded-xl transition-all flex items-center space-x-1"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="messaging" footerNote={"© 2026 AEGIS P2P PROTOCOL // QUANTUM-RESISTANT POST-SNOWDEN ARCHITECTURE"} />
    </div>
  );
};
