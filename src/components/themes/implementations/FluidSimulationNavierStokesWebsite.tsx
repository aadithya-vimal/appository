"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Wind, Sparkles, Compass, Activity, Sliders } from "lucide-react";

export const FluidSimulationNavierStokesWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [viscosity, setViscosity] = useState(0.001);

  return (
    <div className="relative min-h-screen w-full bg-[#030610] text-[#EDE9FE] font-mono selection:bg-[#22D3EE] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#22D3EE] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#22D3EE]"
        >
          ← APPOSITORY // NAVIER-STOKES-CFD
        </a>
      )}

      {/* Computational fluid dynamics grid container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#22D3EE] bg-[#0A1024] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(34,211,238,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#22D3EE] uppercase tracking-[0.3em] font-black border-b border-cyan-950 pb-3">
            <span>NASA LANGLEY WIND TUNNEL // INCOMPRESSIBLE NAVIER-STOKES SOLVER</span>
            <span className="text-yellow-400">REYNOLDS NUMBER: 1.2 × 10⁶</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Velocity Vectors &amp;<br /><span className="text-[#22D3EE]">Vortex Eddies</span>
              </h1>
              <p className="text-xs sm:text-sm text-cyan-200/80 max-w-md leading-relaxed font-sans pt-2">
                Simulating conservation of momentum across a staggered Eulerian pressure-velocity grid, resolving turbulent Kelvin-Helmholtz shear instabilities behind supersonic airfoil profiles.
              </p>
            </div>

            {/* Dynamic Viscosity Control */}
            <div className="p-4 bg-[#0F1836] border border-cyan-800 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase block">KINEMATIC VISCOSITY (ν)</span>
              <div className="text-2xl font-black text-white">{viscosity} M²/S</div>
              <button
                onClick={() => setViscosity((v) => (v >= 0.005 ? 0.0005 : +(v + 0.001).toFixed(4)))}
                className="px-4 py-2 bg-[#22D3EE] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                ADJUST VISCOSITY
              </button>
            </div>
          </div>
        </header>

        {/* Fluid Solver Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "∂u/∂t + (u·∇)u", label: "Momentum Advection", sub: "Non-Linear Convection" },
            { metric: "∇·u = 0", label: "Divergence Free", sub: "Incompressibility Poisson" },
            { metric: "1024 × 1024", label: "Grid Resolution", sub: "Staggered MAC Mesh" },
            { metric: "RK4", label: "Time Integration", sub: "Runge-Kutta 4th Order" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0A1024] border border-cyan-900/60 space-y-1">
              <span className="text-[10px] text-[#22D3EE] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-base sm:text-lg font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-cyan-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* CFD Phenomena */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              phenomenon: "VORTICITY CONFINEMENT",
              desc: "Injecting anti-dissipative energy into swirling eddies to preserve crisp smoke swirls without numerical grid diffusion blurring.",
            },
            {
              phenomenon: "PRESSURE POISSON SOLVER",
              desc: "Iterative Conjugate Gradient solver enforcing zero volume loss across cell faces during sudden aerodynamic shockwave changes.",
            },
            {
              phenomenon: "BOUNDARY LAYER SEPARATION",
              desc: "Adverse pressure gradients causing laminar airflow to detach from curved wings, triggering chaotic turbulent stall wakes.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0A1024] border border-cyan-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.phenomenon}</h3>
              <p className="text-xs text-cyan-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-cyan-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-cyan-500/50 uppercase tracking-widest font-bold">
          <span>MILLENNIUM PRIZE PROBLEM // EXISTENCE AND SMOOTHNESS OF NAVIER-STOKES</span>
          <span>COMPUTATIONAL FLUID DYNAMICS LABORATORY SPECIFICATION</span>
        </footer>
      </div>
    </div>
  );
};
