import React from 'react';
import { ModelPerformanceData } from '../types';
import {
  Award,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  TrendingDown,
  DollarSign,
  Users,
  Target,
  Sparkles,
  Zap
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from 'recharts';

interface ModelPerformancePageProps {
  metrics: ModelPerformanceData;
}

export const ModelPerformancePage: React.FC<ModelPerformancePageProps> = ({
  metrics,
}) => {
  // Detection Lead Time comparison chart data
  const leadTimeData = [
    { system: 'Traditional Threshold Alarm', hours: 0.2, fill: '#64748b' },
    { system: 'SCADA Rule Engine', hours: 0.6, fill: '#f59e0b' },
    { system: 'SafetyNexus AI Engine', hours: 2.4, fill: '#06b6d4' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-cyan-950/60 border border-cyan-800/80 rounded-xl">
              <Award className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <span>AI MODEL PERFORMANCE & ROI VALIDATION</span>
                <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/30">
                  ENTERPRISE BENCHMARK
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Verifiable ML performance metrics, confusion matrix values, and safety impact ROI for investors & plant leadership.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>F1 SCORE: {metrics.f1Score}%</span>
          </div>
        </div>

        {/* Primary ML Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Accuracy Card */}
          <div className="bg-slate-950 border border-emerald-500/40 p-4 rounded-xl shadow-xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-semibold uppercase">Accuracy Score</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black font-mono text-emerald-400 my-1">
              {metrics.accuracyScore}%
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Out of all risky scenarios, <strong>95 of 100</strong> were correctly detected ahead of escalation.
            </p>
          </div>

          {/* False Negative Rate Card */}
          <div className="bg-slate-950 border border-cyan-500/40 p-4 rounded-xl shadow-xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-semibold uppercase">False Negative Rate</span>
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-3xl font-black font-mono text-cyan-400 my-1">
              {metrics.falseNegativeRate}%
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Only <strong>2.8 of 100</strong> actual hazards were missed (Lower is better).
            </p>
          </div>

          {/* Detection Lead Time Card */}
          <div className="bg-slate-950 border border-amber-500/40 p-4 rounded-xl shadow-xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-semibold uppercase">Detection Lead Time</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-black font-mono text-amber-400 my-1">
              +{metrics.detectionLeadTimeHours} Hours
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Detected danger <strong>2.4 hours earlier</strong> than traditional single-sensor threshold alarms.
            </p>
          </div>

          {/* Projected Risk Reduction */}
          <div className="bg-slate-950 border border-indigo-500/40 p-4 rounded-xl shadow-xl">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-semibold uppercase">Risk Reduction</span>
              <TrendingDown className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-3xl font-black font-mono text-indigo-400 my-1">
              -{metrics.projectedRiskReductionPercent}%
            </div>
            <p className="text-[11px] text-slate-300 leading-snug">
              Projected industrial accident reduction across high-risk plant zones.
            </p>
          </div>
        </div>

        {/* Precision / Recall / F1 Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs font-mono">
          <div className="flex items-center justify-between border-r border-slate-800 pr-4">
            <span className="text-slate-400">Precision:</span>
            <span className="text-slate-100 font-bold text-sm">{metrics.precision}%</span>
          </div>
          <div className="flex items-center justify-between border-r border-slate-800 pr-4">
            <span className="text-slate-400">Recall:</span>
            <span className="text-slate-100 font-bold text-sm">{metrics.recall}%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">F1 Score:</span>
            <span className="text-cyan-400 font-bold text-sm">{metrics.f1Score}%</span>
          </div>
        </div>

        {/* Lead Time Comparison Chart */}
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 mb-6">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center justify-between">
            <span>Detection Lead Time Benchmark vs Legacy Systems</span>
            <span className="text-cyan-400 font-mono text-[10px]">12x FASTER EARLY WARNING</span>
          </h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leadTimeData} layout="vertical" margin={{ top: 10, right: 30, left: 140, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} unit=" hrs" />
                <YAxis dataKey="system" type="category" stroke="#94a3b8" fontSize={11} width={140} />
                <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                <Bar dataKey="hours" radius={[0, 6, 6, 0]}>
                  {leadTimeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Safety Impact Dashboard Section */}
        <div>
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>SAFETY IMPACT & VALUE DELIVERED</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
              <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-400">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Lives Protected</div>
                <div className="text-xl font-bold font-mono text-emerald-400">{metrics.livesProtected} Workers</div>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
              <div className="p-3 rounded-lg bg-cyan-950/60 border border-cyan-800 text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Incidents Prevented</div>
                <div className="text-xl font-bold font-mono text-cyan-400">{metrics.incidentsPrevented} Events</div>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
              <div className="p-3 rounded-lg bg-amber-950/60 border border-amber-800 text-amber-400">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Loss Avoided</div>
                <div className="text-xl font-bold font-mono text-amber-400">{metrics.financialLossAvoidedUsd}</div>
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
              <div className="p-3 rounded-lg bg-indigo-950/60 border border-indigo-800 text-indigo-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Compliance Improvement</div>
                <div className="text-xl font-bold font-mono text-indigo-400">+{metrics.complianceImprovementPercent}%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
