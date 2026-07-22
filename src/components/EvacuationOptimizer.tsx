import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  AlertOctagon,
  ShieldAlert,
  ArrowRight,
  Flame,
  CheckCircle2,
  Radio,
  Volume2
} from 'lucide-react';

interface EvacuationOptimizerProps {
  onTriggerEvacuationSiren: () => void;
}

export const EvacuationOptimizer: React.FC<EvacuationOptimizerProps> = ({
  onTriggerEvacuationSiren,
}) => {
  const [simulationActive, setSimulationActive] = useState<boolean>(false);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-950/60 border border-red-800/80 rounded-xl">
            <Compass className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>DYNAMIC EVACUATION ROUTE OPTIMIZER</span>
              <span className="bg-red-500/20 text-red-300 text-[10px] font-mono px-2 py-0.5 rounded border border-red-500/30">
                A* HAZARD AVOIDANCE
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Real-time escape path vector computing based on gas plume velocity, heat maps, and exit availability.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSimulationActive(!simulationActive)}
            className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer"
          >
            {simulationActive ? 'Stop Path Simulation' : 'Simulate Evacuation Flow'}
          </button>
          <button
            onClick={onTriggerEvacuationSiren}
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition shadow-lg shadow-red-950/50 cursor-pointer animate-pulse"
          >
            <Volume2 className="w-4 h-4 text-white" />
            <span>TRIGGER PLANT SIREN</span>
          </button>
        </div>
      </div>

      {/* Map Vector Visualization Canvas */}
      <div className="relative w-full h-64 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-4 flex items-center justify-center mb-4">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />

        {/* Gas Affected Hazard Plume */}
        <div className="absolute top-12 left-1/3 w-36 h-36 bg-red-500/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute top-16 left-1/3 border-2 border-dashed border-red-500 rounded-full w-28 h-28 flex items-center justify-center text-[10px] font-mono text-red-400 font-bold bg-red-950/40">
          ZONE B PLUME (H2S 82ppm)
        </div>

        {/* Blocked Path Marker */}
        <div className="absolute top-24 left-[52%] bg-red-950 border border-red-700 text-red-300 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1 shadow-lg">
          <AlertOctagon className="w-3 h-3 text-red-400" /> BLOCKED ROUTE B2
        </div>

        {/* Safe Evacuation Path (Glowing Green Vector Arrow Line) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          {/* Animated SVG Path from Zone B Mezzanine to Gate 4 Exit */}
          <path
            d="M 120 180 L 120 220 L 320 220 L 520 220 L 720 180"
            fill="none"
            stroke="url(#pathGradient)"
            strokeWidth="4"
            strokeDasharray="8 8"
            className={simulationActive ? 'animate-[dash_2s_linear_infinite]' : ''}
          />
        </svg>

        {/* Exit Points */}
        <div className="absolute bottom-4 left-6 bg-emerald-950 border border-emerald-600 text-emerald-300 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>PRIMARY SAFE EXIT - GATE 4</span>
        </div>

        <div className="absolute top-4 right-6 bg-cyan-950 border border-cyan-600 text-cyan-300 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xl">
          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
          <span>SECONDARY EXIT - GATE 1</span>
        </div>
      </div>

      {/* Evacuation Guidelines */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] font-semibold text-slate-400 uppercase block">Optimal Path Clearance</span>
          <span className="text-sm font-bold text-emerald-400 font-mono">100% Free of Gas / Obstacles</span>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] font-semibold text-slate-400 uppercase block">Est. Clearance Time</span>
          <span className="text-sm font-bold text-cyan-400 font-mono">3.2 Minutes (24 Personnel)</span>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-[10px] font-semibold text-slate-400 uppercase block">Emergency Assembly Point</span>
          <span className="text-sm font-bold text-amber-300 font-mono">Assembly Hub Alpha (North Lawn)</span>
        </div>
      </div>
    </div>
  );
};
