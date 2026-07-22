import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertItem } from '../types';
import {
  Bell,
  AlertOctagon,
  AlertTriangle,
  Info,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Camera,
  ExternalLink
} from 'lucide-react';

interface LiveAlertCenterProps {
  alerts: AlertItem[];
  onResolveAlert: (alertId: string) => void;
}

export const LiveAlertCenter: React.FC<LiveAlertCenterProps> = ({
  alerts,
  onResolveAlert,
}) => {
  const [filter, setFilter] = useState<string>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>('alt-001');

  const filteredAlerts = alerts.filter((a) => {
    if (filter === 'ALL') return true;
    return a.severity === filter;
  });

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return {
          badge: 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse',
          border: 'border-red-500/50',
          icon: <AlertOctagon className="w-4 h-4 text-red-400" />,
          bg: 'bg-red-950/20'
        };
      case 'HIGH':
        return {
          badge: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
          border: 'border-orange-500/50',
          icon: <AlertTriangle className="w-4 h-4 text-orange-400" />,
          bg: 'bg-orange-950/20'
        };
      case 'MEDIUM':
        return {
          badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
          border: 'border-yellow-500/50',
          icon: <Info className="w-4 h-4 text-yellow-400" />,
          bg: 'bg-yellow-950/20'
        };
      default:
        return {
          badge: 'bg-slate-800 text-slate-300 border-slate-700',
          border: 'border-slate-800',
          icon: <Info className="w-4 h-4 text-slate-400" />,
          bg: 'bg-slate-900/50'
        };
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-2xl flex flex-col h-full min-h-[500px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Bell className="w-5 h-5 text-cyan-400 animate-bounce" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping" />
          </div>
          <h3 className="text-base font-bold text-slate-100 tracking-wide">
            LIVE ALERT CENTER
          </h3>
        </div>
        <span className="text-xs font-mono font-bold text-red-400 bg-red-950/50 px-2 py-0.5 rounded border border-red-800">
          {alerts.filter(a => a.status === 'ACTIVE').length} ACTIVE
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 mb-3 overflow-x-auto no-scrollbar pb-1 text-xs">
        {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'].map((sev) => (
          <button
            key={sev}
            onClick={() => setFilter(sev)}
            className={`px-2.5 py-1 rounded-md font-semibold transition cursor-pointer whitespace-nowrap ${
              filter === sev
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 bg-slate-950/60'
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Alert Feed List */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[580px]">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-10 text-slate-500 text-xs">
            <ShieldCheck className="w-8 h-8 mx-auto text-emerald-500/40 mb-2" />
            No active alerts matching filter.
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const style = getSeverityStyle(alert.severity);
            const isExpanded = expandedId === alert.id;

            return (
              <motion.div
                key={alert.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-slate-950 border ${style.border} rounded-xl p-3.5 shadow-lg relative ${style.bg} transition-all`}
              >
                {/* Top Row */}
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    {style.icon}
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${style.badge}`}>
                      {alert.severity}
                    </span>
                    <span className="text-xs font-mono font-bold text-cyan-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                      {alert.zone}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono text-slate-400">
                    {alert.timestamp}
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-xs font-bold text-slate-100 mb-1 leading-snug">
                  {alert.title}
                </h4>

                <p className="text-[11px] text-slate-300 line-clamp-2 mb-2">
                  {alert.description}
                </p>

                {/* Controls Bar */}
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2.5 mt-2">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : alert.id)}
                    className="text-[11px] font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Less Info' : 'Details'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  {alert.status === 'ACTIVE' ? (
                    <button
                      onClick={() => onResolveAlert(alert.id)}
                      className="bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/80 px-2.5 py-1 rounded text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Acknowledge</span>
                    </button>
                  ) : (
                    <span className="text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/50">
                      RESOLVED
                    </span>
                  )}
                </div>

                {/* Expandable Panel */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-3 pt-3 border-t border-slate-800 space-y-2 text-xs"
                    >
                      <div className="bg-slate-900/90 p-2.5 rounded border border-slate-800">
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1">
                          Recommended Action Protocol:
                        </span>
                        <p className="text-[11px] text-slate-200">{alert.actionRequired}</p>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                        <span className="flex items-center gap-1">
                          <Camera className="w-3 h-3 text-cyan-400" /> Live Feed CAM-01
                        </span>
                        <span className="text-cyan-400 hover:underline flex items-center gap-0.5 cursor-pointer">
                          View Snapshot <ExternalLink className="w-3 h-3" />
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};
