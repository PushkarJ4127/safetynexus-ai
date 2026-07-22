import React from 'react';
import { PredictiveMaintenanceItem } from '../types';
import {
  Wrench,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Cpu,
  Sparkles
} from 'lucide-react';

interface PredictiveMaintenancePanelProps {
  items: PredictiveMaintenanceItem[];
  onScheduleMaintenance: (id: string) => void;
}

export const PredictiveMaintenancePanel: React.FC<PredictiveMaintenancePanelProps> = ({
  items,
  onScheduleMaintenance,
}) => {
  const getRiskBadge = (level: string) => {
    switch (level) {
      case 'CRITICAL':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'HIGH':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'MEDIUM':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40';
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-950/60 border border-cyan-800/80 rounded-xl">
            <Wrench className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>AI PREDICTIVE MAINTENANCE ENGINE</span>
              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/30">
                PROBABILISTIC RUL MODEL
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Remaining Useful Life (RUL) estimation with failure probability and AI model confidence scores.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>AVERAGE MODEL CONFIDENCE: 94.8%</span>
        </div>
      </div>

      {/* Equipment Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase font-semibold">
              <th className="py-2.5 px-3">Equipment Item</th>
              <th className="py-2.5 px-3">Zone</th>
              <th className="py-2.5 px-3">Health %</th>
              <th className="py-2.5 px-3">Failure Prob %</th>
              <th className="py-2.5 px-3">Est. Days to Failure</th>
              <th className="py-2.5 px-3">Risk Level</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-950/60 transition">
                <td className="py-3 px-3">
                  <div className="font-bold text-slate-200">{item.name}</div>
                  <div className="text-[10px] text-slate-400 font-mono">ID: {item.equipmentId} • AI Conf: {item.confidenceScore}%</div>
                </td>

                <td className="py-3 px-3">
                  <span className="font-mono text-xs font-bold text-cyan-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {item.zone}
                  </span>
                </td>

                <td className="py-3 px-3">
                  <div className="w-24">
                    <span className={`font-mono font-bold text-xs ${
                      item.healthPercent < 50 ? 'text-red-400' : 'text-emerald-400'
                    }`}>
                      {item.healthPercent}%
                    </span>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div
                        className={`h-full ${
                          item.healthPercent < 50 ? 'bg-red-500' : 'bg-emerald-400'
                        }`}
                        style={{ width: `${item.healthPercent}%` }}
                      />
                    </div>
                  </div>
                </td>

                <td className="py-3 px-3">
                  <div className="w-24">
                    <span className={`font-mono font-bold text-xs ${
                      item.failureProbability > 70 ? 'text-red-400' : 'text-amber-400'
                    }`}>
                      {item.failureProbability}%
                    </span>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-1">
                      <div
                        className={`h-full ${
                          item.failureProbability > 70 ? 'bg-red-500' : 'bg-amber-400'
                        }`}
                        style={{ width: `${item.failureProbability}%` }}
                      />
                    </div>
                  </div>
                </td>

                <td className="py-3 px-3 font-mono font-bold text-amber-300">
                  {item.daysUntilFailure} Days
                </td>

                <td className="py-3 px-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getRiskBadge(item.riskLevel)}`}>
                    {item.riskLevel}
                  </span>
                </td>

                <td className="py-3 px-3 text-right">
                  <button
                    onClick={() => onScheduleMaintenance(item.id)}
                    className="bg-cyan-950 hover:bg-cyan-900 border border-cyan-700 text-cyan-200 px-2.5 py-1 rounded text-[11px] font-semibold transition cursor-pointer"
                  >
                    Schedule Work Order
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
