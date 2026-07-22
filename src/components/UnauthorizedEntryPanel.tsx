import React from 'react';
import { UnauthorizedEntry } from '../types';
import {
  Lock,
  AlertTriangle,
  ShieldAlert,
  UserX,
  CheckCircle2,
  XOctagon
} from 'lucide-react';

interface UnauthorizedEntryPanelProps {
  entries: UnauthorizedEntry[];
  onLockdownGate: (entryId: string) => void;
}

export const UnauthorizedEntryPanel: React.FC<UnauthorizedEntryPanelProps> = ({
  entries,
  onLockdownGate,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <UserX className="w-5 h-5 text-red-400 animate-pulse" />
          <h3 className="text-base font-bold text-slate-100">
            UNAUTHORIZED ENTRY INTRUSION DETECTION
          </h3>
        </div>
        <span className="text-xs font-mono font-bold text-red-400 bg-red-950/50 px-2.5 py-0.5 rounded border border-red-800 animate-pulse">
          PERIMETER WARN
        </span>
      </div>

      <div className="space-y-3">
        {entries.map((item) => (
          <div
            key={item.id}
            className="bg-slate-950 border border-red-500/50 rounded-xl p-3.5 shadow-xl relative overflow-hidden bg-red-950/10"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <span className="font-mono text-xs font-bold text-red-400 bg-red-950 px-2 py-0.5 rounded border border-red-800">
                  {item.workerId}
                </span>
                <span className="text-xs font-bold text-slate-100 ml-2">{item.workerName}</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">{item.timestamp}</span>
            </div>

            <div className="text-xs text-slate-300 bg-slate-900/90 p-2 rounded border border-slate-800 mb-2 font-mono">
              Entered Zone: <strong className="text-amber-300">{item.zoneEntered}</strong>
            </div>

            <div className="flex items-center justify-between border-t border-slate-800 pt-2.5">
              <span className="text-[10px] font-bold text-red-400 bg-red-500/20 px-2 py-0.5 rounded border border-red-500/30">
                THREAT LEVEL: {item.threatLevel}
              </span>

              <button
                onClick={() => onLockdownGate(item.id)}
                className="bg-red-950 hover:bg-red-900 border border-red-700 text-red-200 px-3 py-1 rounded text-xs font-semibold transition cursor-pointer flex items-center gap-1"
              >
                <Lock className="w-3.5 h-3.5 text-red-400" />
                <span>Lockdown Gate</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
