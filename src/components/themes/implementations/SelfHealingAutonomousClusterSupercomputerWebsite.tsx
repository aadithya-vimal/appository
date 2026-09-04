import React, { useState } from 'react';
import { Server, Cpu, ShieldCheck, Activity, RefreshCw, Zap, Layers, HardDrive } from 'lucide-react';

export const SelfHealingAutonomousClusterSupercomputerWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const [nodesHealthy, setNodesHealthy] = useState(1024);
  const [repairedFailures, setRepairedFailures] = useState(19);

  return (
    <div className={`min-h-screen bg-[#07080D] text-[#ECEFF4] font-mono selection:bg-[#5E81AC] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-hidden'}`}>
      {/* Header */}
      <header className="border-b border-[#2E3440] bg-[#0E1117] px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#88C0D0] flex items-center justify-center text-[#2E3440] font-black">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-widest uppercase">AUTONOMOUS CLUSTER &bull; SELF-HEALING</h1>
            <p className="text-[10px] text-[#88C0D0]">Zero-Human Maintenance Supercomputing Fabric</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#A3BE8C]">
          <ShieldCheck className="w-4 h-4" /> 100% Cluster Availability
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0E1117] border border-[#2E3440] rounded-xl p-5 space-y-2">
            <span className="text-xs text-slate-400 block uppercase">Active Tensor Processing Nodes</span>
            <div className="text-3xl font-bold text-white">{nodesHealthy.toLocaleString()} / 1,024</div>
            <p className="text-[11px] text-[#A3BE8C]">All partitions operating at full capacity</p>
          </div>

          <div className="bg-[#0E1117] border border-[#2E3440] rounded-xl p-5 space-y-2">
            <span className="text-xs text-slate-400 block uppercase">Autonomous Self-Healing Actions</span>
            <div className="text-3xl font-bold text-[#88C0D0]">{repairedFailures} Repaired</div>
            <p className="text-[11px] text-slate-400">Zero human intervention required</p>
          </div>

          <div className="bg-[#0E1117] border border-[#2E3440] rounded-xl p-5 space-y-2">
            <span className="text-xs text-slate-400 block uppercase">Network Interconnect Bisection</span>
            <div className="text-3xl font-bold text-white">3.2 Petabits/s</div>
            <p className="text-[11px] text-[#88C0D0]">Ultra-low latency InfiniBand Quantum-2</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2E3440] bg-[#0E1117] py-4 text-center text-xs text-slate-500 font-mono">
        &copy; 2026 Autonomous Supercomputing Systems &bull; Fault-Tolerant Exascale Architecture
      </footer>
    </div>
  );
};

export default SelfHealingAutonomousClusterSupercomputerWebsite;
