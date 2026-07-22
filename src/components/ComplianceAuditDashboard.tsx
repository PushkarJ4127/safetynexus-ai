import React from 'react';
import { ComplianceMetrics } from '../types';
import { ShieldCheck, FileText, AlertTriangle, Award, CheckCircle2 } from 'lucide-react';

interface ComplianceAuditDashboardProps {
  metrics: ComplianceMetrics;
}

export const ComplianceAuditDashboard: React.FC<ComplianceAuditDashboardProps> = ({
  metrics,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-950/60 border border-emerald-800/80 rounded-xl">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>COMPLIANCE & REGULATORY AUDIT DASHBOARD</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/30">
                STATUTORY SCORECARD
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              OISD, DGMS, and Factories Act statutory compliance metrics and audit readiness.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          <Award className="w-3.5 h-3.5 text-amber-400" />
          <span>READINESS SCORE: {metrics.auditReadinessScore}/100</span>
        </div>
      </div>

      {/* Statutory Scores Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
          <div className="text-xs font-semibold text-slate-400">OISD Standard Compliance</div>
          <div className="text-3xl font-black font-mono text-emerald-400 my-1">{metrics.oisdCompliancePercent}%</div>
          <div className="text-[10px] text-slate-500">OISD-105, 116, 137 Audited</div>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
          <div className="text-xs font-semibold text-slate-400">DGMS Regulation Compliance</div>
          <div className="text-3xl font-black font-mono text-emerald-400 my-1">{metrics.dgmsCompliancePercent}%</div>
          <div className="text-[10px] text-slate-500">Mines Safety Directorate</div>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
          <div className="text-xs font-semibold text-slate-400">Factories Act 1948 Compliance</div>
          <div className="text-3xl font-black font-mono text-emerald-400 my-1">{metrics.factoryActCompliancePercent}%</div>
          <div className="text-[10px] text-slate-500">Section 21, 37, 41B Cleared</div>
        </div>

        <div className="bg-slate-950 border border-amber-500/40 p-4 rounded-xl">
          <div className="text-xs font-semibold text-amber-400">Pending Violations</div>
          <div className="text-3xl font-black font-mono text-amber-400 my-1">{metrics.pendingViolationsCount} Flags</div>
          <div className="text-[10px] text-amber-300/70">Action Plan Assigned</div>
        </div>
      </div>
    </div>
  );
};
