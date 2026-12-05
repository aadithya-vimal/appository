"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Orbit, Compass, Globe, Radio } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const OrbitalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#060912] text-[#D8E6F5] font-mono selection:bg-[#06B6D4] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="orbital" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border border-cyan-900/40 rounded-2xl bg-[#0C1222] p-6 sm:p-8 space-y-3 shadow-xl">
          <div className="flex justify-between items-center text-xs text-[#06B6D4] font-bold uppercase tracking-widest border-b border-slate-800 pb-3">
            <span>CONSTELLATION EPHEMERIS // SGP4 PROPAGATION</span>
            <span className="text-emerald-400">TLE EPOCH: 2026-242.41829</span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Orbital Mechanics
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Two-line element set (TLE) mathematical tracking, ground track nadir projections, nodal regression precession rates, and orbital plane cross-link lasers.
          </p>
        </header>

        {/* Keplerian Elements Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-3"}`}>
          {[
            { param: "Semi-Major Axis (a)", val: "6,928 KM", desc: "Radius from Earth center to mean orbital altitude." },
            { param: "Eccentricity (e)", val: "0.00042", desc: "Near-circular orbit minimizing atmospheric drag variation." },
            { param: "Inclination (i)", val: "53.20°", desc: "Orbital plane tilt relative to equatorial plane datum." },
            { param: "RAAN (Ω)", val: "148.24°", desc: "Right ascension of the ascending node celestial coordinate." },
            { param: "Arg of Periapsis (ω)", val: "84.12°", desc: "Angle between ascending node and closest orbital approach." },
            { param: "Mean Anomaly (M)", val: "214.80°", desc: "Current satellite angular position along the orbital ellipse." },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#0C1222] border border-cyan-900/20 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">
                {item.param}
              </span>
              <div className="text-xl font-black text-[#06B6D4]">{item.val}</div>
              <p className="text-[10px] text-slate-400 leading-normal">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="orbital" footerNote={"COORDINATE FRAME: J2000 INERTIAL ORBIT DETERMINATION: KALMAN FILTER CONVERGED"} />
    </div>
  );
};
