import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  AlertTriangle,
  Users,
  FileCheck2,
  Percent,
  MapPin,
  TrendingDown,
  TrendingUp,
  Activity
} from 'lucide-react';

interface KPICardsProps {
  safetyScore: number;
  activeHighRisks: number;
  workersOnSite: number;
  activePermits: number;
  permitConflicts: number;
  compliancePercent: number;
  criticalZones: string[];
}

export const KPICards: React.FC<KPICardsProps> = ({
  safetyScore,
  activeHighRisks,
  workersOnSite,
  activePermits,
  permitConflicts,
  compliancePercent,
  criticalZones,
}) => {
  const cards = [
    {
      id: 'safety-score',
      title: 'Plant Safety Score',
      value: `${safetyScore}%`,
      subtext: safetyScore < 85 ? '-3% past hour' : '+1.2% past hour',
      trend: safetyScore < 85 ? 'down' : 'up',
      color: safetyScore > 85 ? 'text-emerald-400' : safetyScore > 75 ? 'text-amber-400' : 'text-red-400',
      bgColor: 'from-slate-900 via-slate-900 to-slate-950',
      borderColor: safetyScore > 85 ? 'border-emerald-500/30' : 'border-amber-500/40',
      glowColor: safetyScore > 85 ? 'shadow-emerald-950/40' : 'shadow-amber-950/50',
      icon: ShieldCheck,
      badge: safetyScore > 85 ? 'OPTIMAL' : 'ELEVATED RISK',
      badgeBg: safetyScore > 85 ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
    },
    {
      id: 'high-risks',
      title: 'Active High Risks',
      value: `${activeHighRisks} Hazards`,
      subtext: '1 Critical (Zone B) + 2 High',
      trend: 'down',
      color: 'text-red-400',
      bgColor: 'from-slate-900 via-slate-900 to-slate-950',
      borderColor: 'border-red-500/40',
      glowColor: 'shadow-red-950/50',
      icon: AlertTriangle,
      badge: 'ACTION REQ',
      badgeBg: 'bg-red-500/20 text-red-300 border-red-500/30'
    },
    {
      id: 'workers',
      title: 'Workers On Site',
      value: `${workersOnSite}`,
      subtext: '342 Badged Active Personnel',
      trend: 'up',
      color: 'text-cyan-400',
      bgColor: 'from-slate-900 via-slate-900 to-slate-950',
      borderColor: 'border-cyan-500/30',
      glowColor: 'shadow-cyan-950/40',
      icon: Users,
      badge: '100% TRACKED',
      badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
    },
    {
      id: 'permits',
      title: 'Active Permits',
      value: `${activePermits} Active`,
      subtext: `${permitConflicts} Permit Conflict(s) Flagged`,
      trend: permitConflicts > 0 ? 'down' : 'up',
      color: permitConflicts > 0 ? 'text-amber-400' : 'text-cyan-400',
      bgColor: 'from-slate-900 via-slate-900 to-slate-950',
      borderColor: permitConflicts > 0 ? 'border-amber-500/40' : 'border-cyan-500/30',
      glowColor: permitConflicts > 0 ? 'shadow-amber-950/40' : 'shadow-cyan-950/40',
      icon: FileCheck2,
      badge: permitConflicts > 0 ? 'CONFLICT' : 'AUDITED',
      badgeBg: permitConflicts > 0 ? 'bg-amber-500/20 text-amber-300 border-amber-500/30' : 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
    },
    {
      id: 'compliance',
      title: 'Safety Compliance %',
      value: `${compliancePercent}%`,
      subtext: 'OISD + DGMS + Factory Act',
      trend: 'up',
      color: 'text-emerald-400',
      bgColor: 'from-slate-900 via-slate-900 to-slate-950',
      borderColor: 'border-emerald-500/30',
      glowColor: 'shadow-emerald-950/40',
      icon: Percent,
      badge: 'HIGH AUDIT',
      badgeBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    },
    {
      id: 'critical-zones',
      title: 'Critical Zones',
      value: criticalZones.join(' & '),
      subtext: 'Zone B (Gas + Heat) & Zone D (Density)',
      trend: 'down',
      color: 'text-amber-400',
      bgColor: 'from-slate-900 via-slate-900 to-slate-950',
      borderColor: 'border-amber-500/40',
      glowColor: 'shadow-amber-950/50',
      icon: MapPin,
      badge: 'MONITORED',
      badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className={`bg-gradient-to-b ${card.bgColor} border ${card.borderColor} rounded-xl p-4 relative overflow-hidden shadow-xl ${card.glowColor} group hover:border-cyan-400/60 transition-all`}
          >
            {/* Top row */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                {card.title}
              </span>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${card.badgeBg}`}>
                {card.badge}
              </span>
            </div>

            {/* Main Value */}
            <div className="flex items-baseline justify-between my-1">
              <motion.span
                key={card.value}
                initial={{ scale: 0.9, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className={`text-2xl font-extrabold font-mono tracking-tight ${card.color}`}
              >
                {card.value}
              </motion.span>
              <div className="p-2 rounded-lg bg-slate-800/80 border border-slate-700/50 text-slate-300 group-hover:scale-110 transition-transform">
                <Icon className="w-4 h-4 text-cyan-400" />
              </div>
            </div>

            {/* Subtext and trend */}
            <div className="flex items-center gap-1.5 mt-2 text-[11px] text-slate-400 border-t border-slate-800/60 pt-2">
              {card.trend === 'up' ? (
                <TrendingUp className="w-3 h-3 text-emerald-400" />
              ) : (
                <TrendingDown className="w-3 h-3 text-amber-400" />
              )}
              <span className="truncate">{card.subtext}</span>
            </div>

            {/* Ambient Background Glow */}
            <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-all pointer-events-none" />
          </motion.div>
        );
      })}
    </div>
  );
};
