import React from 'react';
import { SOSRequest } from '../types';
import {
  HeartPulse,
  ShieldAlert,
  MapPin,
  Clock,
  CheckCircle2,
  PhoneCall,
  UserCheck
} from 'lucide-react';

interface WorkerSOSSystemProps {
  sosRequests: SOSRequest[];
  onDispatchTeam: (sosId: string) => void;
}

export const WorkerSOSSystem: React.FC<WorkerSOSSystemProps> = ({
  sosRequests,
  onDispatchTeam,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-red-400 animate-pulse" />
          <h3 className="text-base font-bold text-slate-100">
            WORKER SOS EMERGENCY DISPATCH
          </h3>
        </div>
        <span className="text-xs font-mono font-bold text-red-400 bg-red-950/50 px-2.5 py-0.5 rounded border border-red-800 animate-pulse">
          {sosRequests.filter((s) => s.status === 'ACTIVE').length} ACTIVE SOS
        </span>
      </div>

      <div className="space-y-3">
        {sosRequests.map((sos) => (
          <div
            key={sos.id}
            className="bg-slate-950 border border-red-500/60 rounded-xl p-4 shadow-xl relative bg-red-950/20"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <span className="font-mono text-xs font-bold text-red-400 bg-red-950 px-2 py-0.5 rounded border border-red-800">
                  {sos.workerId}
                </span>
                <span className="text-sm font-bold text-slate-100 ml-2">{sos.workerName}</span>
              </div>
              <span className="text-xs font-mono text-slate-400">{sos.timestamp}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs mb-3">
              <div className="bg-slate-900/90 p-2 rounded border border-slate-800 text-slate-300 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Location: <strong className="text-cyan-300">{sos.location}</strong></span>
              </div>
              <div className="bg-slate-900/90 p-2 rounded border border-slate-800 text-slate-300 flex items-center gap-1.5 font-mono">
                <HeartPulse className="w-3.5 h-3.5 text-red-400" />
                <span>Heart Rate: <strong className="text-red-400">{sos.heartRate} BPM</strong></span>
              </div>
            </div>

            <div className="bg-slate-900 p-2.5 rounded border border-slate-800 text-xs text-slate-300 mb-3">
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Assigned Response Team</span>
              <span className="font-semibold text-amber-300">{sos.responseTeamAssigned}</span>
            </div>

            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                STATUS: {sos.status}
              </span>

              <button
                onClick={() => onDispatchTeam(sos.id)}
                className="bg-red-600 hover:bg-red-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 transition shadow-lg shadow-red-950/50 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Dispatch Medical Unit</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
