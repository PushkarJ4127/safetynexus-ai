import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoneData } from '../types';
import {
  MapPin,
  Activity,
  Flame,
  Wind,
  Thermometer,
  Volume2,
  Users,
  FileText,
  Wrench,
  AlertOctagon,
  CheckCircle2,
  X,
  Zap,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

interface LiveRiskMapProps {
  zones: ZoneData[];
  selectedZone: ZoneData | null;
  onSelectZone: (zone: ZoneData) => void;
  onExecuteAction: (actionTitle: string, zoneId: string) => void;
}

export const LiveRiskMap: React.FC<LiveRiskMapProps> = ({
  zones,
  selectedZone,
  onSelectZone,
  onExecuteAction,
}) => {
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  const getSeverityBadge = (status: string) => {
    switch (status) {
      case 'Critical':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'High Risk':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/40';
      case 'Warning':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40';
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    }
  };

  const getSeverityBg = (color: string) => {
    switch (color) {
      case 'red':
        return 'from-red-950/80 via-slate-900 to-slate-950 border-red-500/60 shadow-red-950/50';
      case 'orange':
        return 'from-orange-950/70 via-slate-900 to-slate-950 border-orange-500/50 shadow-orange-950/40';
      case 'yellow':
        return 'from-yellow-950/60 via-slate-900 to-slate-950 border-yellow-500/50 shadow-yellow-950/40';
      default:
        return 'from-emerald-950/40 via-slate-900 to-slate-950 border-emerald-500/30 shadow-emerald-950/30';
    }
  };

  const getZoneSvgColor = (color: string) => {
    switch (color) {
      case 'red':
        return { fill: 'rgba(239, 68, 68, 0.25)', stroke: '#ef4444' };
      case 'orange':
        return { fill: 'rgba(249, 115, 22, 0.22)', stroke: '#f97316' };
      case 'yellow':
        return { fill: 'rgba(234, 179, 8, 0.2)', stroke: '#eab308' };
      default:
        return { fill: 'rgba(16, 185, 129, 0.15)', stroke: '#10b981' };
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 relative overflow-hidden shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-5 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-slate-100 tracking-wide">
              LIVE INDUSTRIAL RISK MAP
            </h2>
            <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/30">
              VECTOR PLANT OVERLAY
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time thermal & risk state across plant zones. Click any zone for detailed telemetry.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-xs bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500" />
            <span className="text-slate-300 font-medium">Safe</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-sm shadow-yellow-400" />
            <span className="text-slate-300 font-medium">Warning</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-sm shadow-orange-500" />
            <span className="text-slate-300 font-medium">High Risk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping shadow-sm shadow-red-500" />
            <span className="text-red-400 font-bold">Critical</span>
          </div>
        </div>
      </div>

      {/* Main Vector Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {zones.map((zone) => {
          const isSelected = selectedZone?.id === zone.id;
          const isHovered = hoveredZone === zone.id;
          const style = getSeverityBg(zone.color);

          return (
            <motion.div
              key={zone.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onMouseEnter={() => setHoveredZone(zone.id)}
              onMouseLeave={() => setHoveredZone(null)}
              onClick={() => onSelectZone(zone)}
              className={`bg-gradient-to-br ${style} border-2 rounded-xl p-4 cursor-pointer relative overflow-hidden transition-all duration-300 ${
                isSelected ? 'ring-2 ring-cyan-400 shadow-cyan-950/60 scale-[1.01]' : ''
              }`}
            >
              {/* Top Row: Zone Name & Severity Pill */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-extrabold text-cyan-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {zone.name}
                  </span>
                  <span className="text-xs font-semibold text-slate-200 truncate max-w-[140px]">
                    {zone.label}
                  </span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getSeverityBadge(zone.status)}`}>
                  {zone.status.toUpperCase()}
                </span>
              </div>

              {/* Risk Gauge Bar & Big Score */}
              <div className="flex items-center justify-between bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/80 mb-3">
                <div>
                  <div className="text-[10px] uppercase font-semibold text-slate-400">
                    Risk Score
                  </div>
                  <div className={`text-2xl font-black font-mono ${
                    zone.riskScore > 80 ? 'text-red-400' : zone.riskScore > 50 ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {zone.riskScore}<span className="text-xs text-slate-500 font-normal">/100</span>
                  </div>
                </div>

                {/* Progress Ring / Bar */}
                <div className="w-24 bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700 p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${zone.riskScore}%` }}
                    transition={{ duration: 0.5 }}
                    className={`h-full rounded-full ${
                      zone.riskScore > 80 ? 'bg-red-500' : zone.riskScore > 50 ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                  />
                </div>
              </div>

              {/* Sensor Quick Telemetry Pills */}
              <div className="grid grid-cols-2 gap-2 text-[11px] mb-3">
                <div className="flex items-center justify-between bg-slate-900/80 px-2 py-1 rounded border border-slate-800">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Wind className="w-3 h-3 text-cyan-400" /> H2S:
                  </span>
                  <span className="font-mono font-bold text-slate-200">{zone.sensors.h2s}</span>
                </div>
                <div className="flex items-center justify-between bg-slate-900/80 px-2 py-1 rounded border border-slate-800">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Thermometer className="w-3 h-3 text-amber-400" /> Temp:
                  </span>
                  <span className="font-mono font-bold text-slate-200">{zone.sensors.temp}</span>
                </div>
              </div>

              {/* Workers & Permits Count */}
              <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-2.5">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{zone.workers} Workers</span>
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-amber-400" />
                  <span>{zone.permits} Permits</span>
                </span>
                <span className="text-[10px] text-cyan-400 font-semibold group-hover:underline flex items-center gap-0.5">
                  Details <ArrowRight className="w-3 h-3" />
                </span>
              </div>

              {/* Pulse effect if critical */}
              {zone.status === 'Critical' && (
                <div className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full animate-ping pointer-events-none" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Slide-over Zone Details Modal / Drawer */}
      <AnimatePresence>
        {selectedZone && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full sm:w-[480px] bg-slate-950 border-l border-cyan-500/40 shadow-2xl z-50 p-6 overflow-y-auto flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                    <ShieldAlert className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                      <span>{selectedZone.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded border ${getSeverityBadge(selectedZone.status)}`}>
                        {selectedZone.status}
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400">{selectedZone.label}</p>
                  </div>
                </div>
                <button
                  onClick={() => onSelectZone(null as any)}
                  className="p-2 text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Risk Gauge Header Card */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 mb-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase">Zone Risk Score</span>
                  <span className="text-xs font-mono text-cyan-400">Target Threshold: &lt;30%</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`text-4xl font-extrabold font-mono ${
                    selectedZone.riskScore > 80 ? 'text-red-400' : selectedZone.riskScore > 50 ? 'text-amber-400' : 'text-emerald-400'
                  }`}>
                    {selectedZone.riskScore}%
                  </div>
                  <div className="flex-1">
                    <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden p-0.5 border border-slate-700">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          selectedZone.riskScore > 80 ? 'bg-red-500' : selectedZone.riskScore > 50 ? 'bg-amber-400' : 'bg-emerald-400'
                        }`}
                        style={{ width: `${selectedZone.riskScore}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">
                      Compound Score based on 12 IoT sensors + active permit hazards.
                    </div>
                  </div>
                </div>
              </div>

              {/* Sensor Telemetry Grid */}
              <div className="mb-5">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span>Current Sensor Readings</span>
                </h4>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-slate-400 text-[10px]">CO2 Level</div>
                      <div className="font-mono font-bold text-slate-100 text-sm">{selectedZone.sensors.co2}</div>
                    </div>
                    <Wind className="w-4 h-4 text-cyan-400" />
                  </div>

                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-slate-400 text-[10px]">H2S Toxic Gas</div>
                      <div className="font-mono font-bold text-red-400 text-sm">{selectedZone.sensors.h2s}</div>
                    </div>
                    <Flame className="w-4 h-4 text-red-400" />
                  </div>

                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-slate-400 text-[10px]">Temperature</div>
                      <div className="font-mono font-bold text-amber-400 text-sm">{selectedZone.sensors.temp}</div>
                    </div>
                    <Thermometer className="w-4 h-4 text-amber-400" />
                  </div>

                  <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-slate-400 text-[10px]">Noise Level</div>
                      <div className="font-mono font-bold text-slate-100 text-sm">{selectedZone.sensors.noise}</div>
                    </div>
                    <Volume2 className="w-4 h-4 text-cyan-400" />
                  </div>
                </div>
              </div>

              {/* Active Permits & Workers */}
              <div className="mb-5 grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px] mb-1">Workers Present</div>
                  <div className="text-lg font-bold font-mono text-cyan-300 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-cyan-400" />
                    <span>{selectedZone.workers} Personnel</span>
                  </div>
                </div>

                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px] mb-1">Active Permits</div>
                  <div className="text-lg font-bold font-mono text-amber-300 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-amber-400" />
                    <span>{selectedZone.permits} Active</span>
                  </div>
                </div>
              </div>

              {/* Maintenance Activities */}
              <div className="mb-5">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-amber-400" />
                  <span>Ongoing Activities</span>
                </h4>
                <div className="space-y-2">
                  {selectedZone.activities.map((act, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg text-xs text-slate-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended Action Triggers */}
            <div className="border-t border-slate-800 pt-4 mt-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>Recommended Automated Actions</span>
              </h4>
              <div className="space-y-2">
                <button
                  onClick={() => onExecuteAction(`Engage 100% Forced Ventilation in ${selectedZone.name}`, selectedZone.id)}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-2 px-3 rounded-lg text-xs flex items-center justify-between transition cursor-pointer shadow-lg shadow-cyan-950/50"
                >
                  <span>Engage Emergency Purging Fans</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onExecuteAction(`Suspend Hot Work Permits in ${selectedZone.name}`, selectedZone.id)}
                  className="w-full bg-red-950 hover:bg-red-900 text-red-200 border border-red-700 font-semibold py-2 px-3 rounded-lg text-xs flex items-center justify-between transition cursor-pointer"
                >
                  <span>Revoke Active Hot Work Permits</span>
                  <AlertOctagon className="w-4 h-4 text-red-400" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
