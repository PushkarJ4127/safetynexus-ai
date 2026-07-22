import React from 'react';
import { motion } from 'motion/react';
import { WorkerInfo } from '../types';
import {
  Users,
  AlertTriangle,
  HardHat,
  HeartPulse,
  ShieldAlert,
  Search,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';

interface WorkerSafetyMonitorProps {
  workers: WorkerInfo[];
  sosActiveCount: number;
}

export const WorkerSafetyMonitor: React.FC<WorkerSafetyMonitorProps> = ({
  workers,
  sosActiveCount,
}) => {
  const activeWorkersCount = 342;
  const restrictedAreaCount = workers.filter((w) => w.restrictedAreaViolation).length;
  const missingPpeCount = workers.filter((w) => !w.ppeCompliance.helmet || !w.ppeCompliance.mask).length;
  const fatigueWorkersCount = workers.filter((w) => w.fatigueIndex > 70).length;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-950/60 border border-cyan-800/80 rounded-xl">
            <Users className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>WORKER SAFETY & FATIGUE MONITOR</span>
              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/30">
                BLE / RFID TELEMETRY
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Real-time personnel tracking, fatigue metrics, restricted area detection, and PPE compliance.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
          <span>342 BADGED ON SITE</span>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-5">
        <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
          <div className="text-[10px] font-semibold text-slate-400 uppercase">Active Workers</div>
          <div className="text-2xl font-black font-mono text-cyan-400 my-1">{activeWorkersCount}</div>
          <div className="text-[10px] text-slate-500">100% Badged Tracked</div>
        </div>

        <div className="bg-slate-950 border border-amber-500/40 p-3 rounded-xl">
          <div className="text-[10px] font-semibold text-amber-400 uppercase">Restricted Areas</div>
          <div className="text-2xl font-black font-mono text-amber-400 my-1">{restrictedAreaCount}</div>
          <div className="text-[10px] text-amber-300/70">Unauthorized Cell Entry</div>
        </div>

        <div className="bg-slate-950 border border-red-500/40 p-3 rounded-xl">
          <div className="text-[10px] font-semibold text-red-400 uppercase">Missing PPE</div>
          <div className="text-2xl font-black font-mono text-red-400 my-1">{missingPpeCount}</div>
          <div className="text-[10px] text-red-300/70">AI Camera Flagged</div>
        </div>

        <div className="bg-slate-950 border border-red-500/60 p-3 rounded-xl animate-pulse">
          <div className="text-[10px] font-semibold text-red-400 uppercase">SOS Requests</div>
          <div className="text-2xl font-black font-mono text-red-400 my-1">{sosActiveCount}</div>
          <div className="text-[10px] text-red-300">Active Emergency</div>
        </div>

        <div className="bg-slate-950 border border-purple-500/40 p-3 rounded-xl">
          <div className="text-[10px] font-semibold text-purple-400 uppercase">High Fatigue Risk</div>
          <div className="text-2xl font-black font-mono text-purple-400 my-1">{fatigueWorkersCount}</div>
          <div className="text-[10px] text-purple-300/70">Shift Duration &gt;10 hrs</div>
        </div>
      </div>

      {/* Workers Roster Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase font-semibold">
              <th className="py-2.5 px-3">Worker Info</th>
              <th className="py-2.5 px-3">Zone Location</th>
              <th className="py-2.5 px-3">Helmet & Vest</th>
              <th className="py-2.5 px-3">Mask & Boots</th>
              <th className="py-2.5 px-3">Fatigue Risk Index</th>
              <th className="py-2.5 px-3">Restricted Area</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {workers.map((worker) => (
              <tr key={worker.id} className="hover:bg-slate-950/60 transition">
                <td className="py-3 px-3">
                  <div className="font-bold text-slate-200">{worker.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono">{worker.id} • {worker.role}</div>
                </td>

                <td className="py-3 px-3">
                  <span className="font-mono text-xs font-bold text-cyan-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {worker.zone}
                  </span>
                </td>

                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <span className={`flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                      worker.ppeCompliance.helmet ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'
                    }`}>
                      {worker.ppeCompliance.helmet ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3 text-red-400" />}
                      Helmet
                    </span>
                    <span className={`flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                      worker.ppeCompliance.vest ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'
                    }`}>
                      {worker.ppeCompliance.vest ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3 text-red-400" />}
                      Vest
                    </span>
                  </div>
                </td>

                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <span className={`flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                      worker.ppeCompliance.mask ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'
                    }`}>
                      {worker.ppeCompliance.mask ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3 text-red-400" />}
                      Mask
                    </span>
                    <span className={`flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                      worker.ppeCompliance.boots ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'
                    }`}>
                      {worker.ppeCompliance.boots ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <XCircle className="w-3 h-3 text-red-400" />}
                      Boots
                    </span>
                  </div>
                </td>

                <td className="py-3 px-3">
                  <div className="w-28">
                    <div className="flex justify-between text-[10px] font-mono mb-0.5">
                      <span className="text-slate-400">Index</span>
                      <span className={worker.fatigueIndex > 70 ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                        {worker.fatigueIndex}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${worker.fatigueIndex > 70 ? 'bg-red-500' : worker.fatigueIndex > 50 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                        style={{ width: `${worker.fatigueIndex}%` }}
                      />
                    </div>
                  </div>
                </td>

                <td className="py-3 px-3">
                  {worker.restrictedAreaViolation ? (
                    <span className="bg-red-500/20 text-red-300 border border-red-500/40 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 w-fit animate-pulse">
                      <AlertTriangle className="w-3 h-3 text-red-400" /> VIOLATION
                    </span>
                  ) : (
                    <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-medium px-2 py-0.5 rounded">
                      CLEARED
                    </span>
                  )}
                </td>

                <td className="py-3 px-3 text-right">
                  <button className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white px-2 py-1 rounded text-[11px] font-medium transition cursor-pointer">
                    Issue Advisory
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
