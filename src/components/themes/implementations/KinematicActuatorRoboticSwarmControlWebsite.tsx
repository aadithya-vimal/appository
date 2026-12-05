"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Bot, Navigation, Target, Activity, Cpu, Sliders, Shield, Zap } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const KinematicActuatorRoboticSwarmControlWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [swarmSize, setSwarmSize] = useState(48);
  const [formation, setFormation] = useState<'perimeter' | 'search' | 'cluster'>('perimeter');

  return (
    <div className={`relative min-h-screen bg-[#0C0E14] text-[#E5E9F0] font-mono selection:bg-[#EBCB8B] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="robotic" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-[#2E3440] bg-[#141824] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#EBCB8B] flex items-center justify-center text-[#2E3440] font-black">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-widest uppercase">ROBOTIC_SWARM &bull; KINEMATICS</h1>
            <p className="text-[10px] text-[#EBCB8B]">6-Axis Actuator Telemetry &amp; Path Planning</p>
          </div>
        </div>

        <div className="flex gap-2">
          {['perimeter', 'search', 'cluster'].map((form) => (
            <button
              key={form}
              onClick={() => setFormation(form as any)}
              className={`px-3 py-1 rounded text-xs uppercase font-bold border transition-all ${formation === form ? 'bg-[#EBCB8B] text-[#2E3440] border-white' : 'bg-[#1E2433] text-slate-300 border-slate-700'}`}
            >
              {form}
            </button>
          ))}
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#141824] border border-[#2E3440] rounded-xl p-5 space-y-2">
            <span className="text-xs text-slate-400 block uppercase">Active Autonomous Drones</span>
            <div className="text-3xl font-bold text-white">{swarmSize} Quadcopters</div>
            <p className="text-[11px] text-[#A3BE8C]">Collision avoidance &lt; 0.5ms response</p>
          </div>

          <div className="bg-[#141824] border border-[#2E3440] rounded-xl p-5 space-y-2">
            <span className="text-xs text-slate-400 block uppercase">Kinematic Torque Efficiency</span>
            <div className="text-3xl font-bold text-[#EBCB8B]">96.4% Output</div>
            <p className="text-[11px] text-slate-400">Brushless FOC motor controllers</p>
          </div>

          <div className="bg-[#141824] border border-[#2E3440] rounded-xl p-5 space-y-2">
            <span className="text-xs text-slate-400 block uppercase">RTK-GPS Positioning</span>
            <div className="text-3xl font-bold text-white">±2.4 mm Accuracy</div>
            <p className="text-[11px] text-[#88C0D0]">Centimeter-level spatial precision</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="robotic" footerNote={"© 2026 Kinematic Robotics Swarm Control · ROS2 Real-Time Micro-Kernel"} />
    </div>
  );
};

export default KinematicActuatorRoboticSwarmControlWebsite;
