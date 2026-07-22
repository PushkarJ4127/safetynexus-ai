import React from 'react';
import { motion } from 'motion/react';
import { EquipmentHealth } from '../types';
import {
  Cpu,
  Thermometer,
  Activity,
  Gauge,
  RotateCw,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Wrench,
  Sparkles
} from 'lucide-react';

interface DigitalTwinViewProps {
  equipment: EquipmentHealth[];
  onInspectEquipment: (eqId: string) => void;
}

export const DigitalTwinView: React.FC<DigitalTwinViewProps> = ({
  equipment,
  onInspectEquipment,
}) => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Critical':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'Warning':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-950/60 border border-cyan-800/80 rounded-xl">
            <Cpu className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>INDUSTRIAL DIGITAL TWIN CONTROL</span>
              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/30">
                TELEMETRY MESH
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Live IoT sensor telemetry and machine health models for critical heavy equipment.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>REAL-TIME SCADA SYNC</span>
        </div>
      </div>

      {/* Equipment Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {equipment.map((eq) => {
          const isCritical = eq.status === 'Critical';
          const isWarning = eq.status === 'Warning';

          return (
            <motion.div
              key={eq.id}
              whileHover={{ y: -4 }}
              className={`bg-slate-950 border ${
                isCritical
                  ? 'border-red-500/60 shadow-red-950/40'
                  : isWarning
                  ? 'border-amber-500/50 shadow-amber-950/30'
                  : 'border-slate-800 shadow-slate-950/50'
              } rounded-xl p-4 shadow-2xl relative overflow-hidden flex flex-col justify-between`}
            >
              <div>
                {/* Top Row */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {eq.zone}
                    </span>
                    <h4 className="text-sm font-bold text-slate-100 mt-1 leading-snug">
                      {eq.name}
                    </h4>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusBadge(eq.status)}`}>
                    {eq.status.toUpperCase()}
                  </span>
                </div>

                {/* Animated Circular Dial / Gauge Display */}
                <div className="bg-slate-900/90 border border-slate-800/80 rounded-xl p-3 my-3 text-center relative">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold mb-1">
                    Equipment Health Index
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <div className={`text-3xl font-black font-mono ${
                      eq.healthPercent < 50 ? 'text-red-400' : eq.healthPercent < 75 ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {eq.healthPercent}%
                    </div>
                  </div>

                  {/* Health Progress Bar */}
                  <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden border border-slate-700">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        eq.healthPercent < 50 ? 'bg-red-500' : eq.healthPercent < 75 ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${eq.healthPercent}%` }}
                    />
                  </div>
                </div>

                {/* Metrics Breakdown */}
                <div className="space-y-2 text-xs mb-4">
                  <div className="flex items-center justify-between bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800/80">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Thermometer className="w-3.5 h-3.5 text-amber-400" /> Temperature:
                    </span>
                    <span className="font-mono font-bold text-slate-100">{eq.temperature}</span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800/80">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Gauge className="w-3.5 h-3.5 text-cyan-400" /> Pressure:
                    </span>
                    <span className="font-mono font-bold text-slate-100">{eq.pressure}</span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800/80">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-indigo-400" /> Vibration:
                    </span>
                    <span className="font-mono font-bold text-slate-100">{eq.vibration}</span>
                  </div>

                  {eq.rpm && (
                    <div className="flex items-center justify-between bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800/80">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <RotateCw className="w-3.5 h-3.5 text-emerald-400" /> Speed RPM:
                      </span>
                      <span className="font-mono font-bold text-slate-100">{eq.rpm}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-400 font-mono">
                  Inspected: {eq.lastInspection}
                </span>
                <button
                  onClick={() => onInspectEquipment(eq.id)}
                  className="bg-slate-900 hover:bg-cyan-950 text-cyan-300 hover:text-cyan-200 border border-slate-700 hover:border-cyan-500 px-2.5 py-1 rounded font-medium transition cursor-pointer flex items-center gap-1"
                >
                  <Wrench className="w-3 h-3" />
                  <span>Inspect</span>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
