"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Mic, Volume2, Radio, Activity, Sparkles, MessageSquare, Shield, AudioWaveform } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const AcousticWaveformVoiceFirstInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('Schedule a deep-work sprint tomorrow from 9am to noon and mute notifications.');

  return (
    <div className={`relative min-h-screen bg-[#0A0D14] text-[#E0E6F5] font-sans selection:bg-[#38BDF8] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="voice-first" isStandalone={isStandalone} />
      <div id="hero">
      {/* Voice Bar Header */}
      <header className="border-b border-[#1E293B] bg-[#0F172A]/80 backdrop-blur-xl px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-wide">VOICE_FIRST &bull; ACOUSTIC MESH</h1>
            <p className="text-xs text-cyan-400">Conversational Neural Audio Stream &bull; Low Latency &lt; 150ms</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono text-slate-300">Beamforming Mic Array Active</span>
        </div>
      </header>

      {/* Main Voice Interactive Canvas */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-10 text-center">
        {/* Pulsing Acoustic Visualizer */}
        <div className="py-8 space-y-6">
          <div className="flex justify-center items-end gap-1.5 h-24 max-w-md mx-auto">
            {[20, 45, 80, 100, 65, 90, 40, 75, 95, 30, 85, 60, 90, 100, 70, 40, 85, 55, 30, 70, 95, 50].map((h, idx) => (
              <div
                key={idx}
                className="w-1.5 bg-gradient-to-t from-[#0284C7] via-[#38BDF8] to-[#F472B6] rounded-full transition-all duration-150"
                style={{ height: isListening ? `${h}%` : '15%' }}
              />
            ))}
          </div>

          <button
            onClick={() => setIsListening(!isListening)}
            className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center transition-all shadow-2xl ${
              isListening
                ? 'bg-red-500 text-white shadow-[0_0_30px_#EF4444] scale-110'
                : 'bg-gradient-to-tr from-[#0284C7] to-[#38BDF8] text-white shadow-[0_0_30px_#38BDF8] hover:scale-105'
            }`}
          >
            <Mic className="w-9 h-9" />
          </button>

          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">
            {isListening ? 'Listening... Speak your command naturally' : 'Tap Microphone to Speak'}
          </p>
        </div>

        {/* Live Acoustic Transcript */}
        <div className="bg-[#131B2E] border border-[#1E293B] rounded-2xl p-6 text-left shadow-xl space-y-3">
          <div className="flex justify-between items-center text-xs font-mono text-cyan-400">
            <span>REAL-TIME NEURAL TRANSCRIBER</span>
            <span>Confidence: 99.8%</span>
          </div>
          <p className="text-base md:text-lg text-white font-medium italic">
            &ldquo;{transcript}&rdquo;
          </p>
          <div className="text-xs text-slate-400 pt-2 border-t border-[#1E293B] flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Intent Extracted: <strong>Action: CreateCalendarEvent</strong> &bull; Start: Tomorrow 09:00 &bull; DND: true</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="voice-first" footerNote={"© 2026 Voice-First Acoustic Computing · Full-Duplex Neural Audio Processing"} />
    </div>
  );
};

export default AcousticWaveformVoiceFirstInterfaceWebsite;
