import React from 'react';
import { CrowdCluster } from '../types';
import {
  Users,
  AlertTriangle,
  Flame,
  ShieldAlert,
  Radio
} from 'lucide-react';

interface CrowdDensityMonitorProps {
  clusters: CrowdCluster[];
}

export const CrowdDensityMonitor: React.FC<CrowdDensityMonitorProps> = ({
  clusters,
}) => {
  const getDensityBadge = (level: string) => {
    switch (level) {
      case 'Dangerous':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'High':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Medium':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40';
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold text-slate-100">
            CROWD DENSITY & CLUSTER HEATMAP
          </h3>
        </div>
        <span className="text-xs font-mono text-cyan-400 bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
          3 HAZARD CLUSTERS
        </span>
      </div>

      {/* Density Legend */}
      <div className="flex items-center gap-2 mb-4 text-xs bg-slate-950 p-2 rounded-lg border border-slate-800">
        <span className="text-slate-400 font-medium mr-1">Density Thresholds:</span>
        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Low</span>
        <span className="px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">Medium</span>
        <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">High</span>
        <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30 animate-pulse">Dangerous</span>
      </div>

      {/* Clusters List */}
      <div className="space-y-3">
        {clusters.map((c) => (
          <div
            key={c.id}
            className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 shadow-lg relative overflow-hidden"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <span className="font-mono text-xs font-bold text-cyan-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  {c.zone}
                </span>
                <span className="text-xs font-bold text-slate-100 ml-2">{c.locationLabel}</span>
              </div>

              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getDensityBadge(c.densityLevel)}`}>
                {c.densityLevel.toUpperCase()} DENSITY
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300 bg-slate-900/80 p-2 rounded border border-slate-800 mb-2">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-cyan-400" />
                <span>Worker Count: <strong className="text-white font-mono">{c.workerCount}</strong></span>
              </span>
              <span className="text-slate-400 font-mono">Max Capacity: {c.maxAllowed}</span>
            </div>

            <div className="text-[11px] text-amber-400 flex items-center gap-1.5 bg-amber-950/20 p-2 rounded border border-amber-800/40">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Proximity Hazard: {c.hazardProximity}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
