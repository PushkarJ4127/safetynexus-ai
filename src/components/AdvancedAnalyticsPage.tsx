import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { LineChart as LineChartIcon, BarChart3, TrendingUp, AlertTriangle } from 'lucide-react';

export const AdvancedAnalyticsPage: React.FC = () => {
  // Sample analytics data over past 7 days
  const riskTrendData = [
    { day: 'Mon', riskScore: 42, nearMisses: 4, permitConflicts: 1 },
    { day: 'Tue', riskScore: 38, nearMisses: 2, permitConflicts: 0 },
    { day: 'Wed', riskScore: 65, nearMisses: 7, permitConflicts: 3 },
    { day: 'Thu', riskScore: 78, nearMisses: 9, permitConflicts: 4 },
    { day: 'Fri', riskScore: 84, nearMisses: 11, permitConflicts: 2 },
    { day: 'Sat', riskScore: 52, nearMisses: 3, permitConflicts: 1 },
    { day: 'Sun', riskScore: 45, nearMisses: 2, permitConflicts: 0 },
  ];

  const violationsData = [
    { type: 'No Helmet', count: 18 },
    { type: 'No Mask', count: 32 },
    { type: 'Restricted Entry', count: 12 },
    { type: 'No Vest', count: 6 },
    { type: 'Fatigue Limit', count: 15 },
  ];

  const complianceTrendData = [
    { month: 'Jan', oisd: 88, dgms: 85, factoryAct: 92 },
    { month: 'Feb', oisd: 90, dgms: 87, factoryAct: 94 },
    { month: 'Mar', oisd: 91, dgms: 89, factoryAct: 95 },
    { month: 'Apr', oisd: 93, dgms: 90, factoryAct: 97 },
    { month: 'May', oisd: 94, dgms: 92, factoryAct: 98 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-5">
          <div className="p-2.5 bg-cyan-950/60 border border-cyan-800/80 rounded-xl">
            <LineChartIcon className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">ADVANCED SAFETY ANALYTICS</h2>
            <p className="text-xs text-slate-400">
              Longitudinal risk trend over time, permit conflict distributions, near-miss events, and compliance trajectory.
            </p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Risk Trend & Near Misses */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Risk Trend & Near Miss Events (7 Days)</span>
              <span className="text-cyan-400 font-mono text-[10px]">AVG: 58%</span>
            </h3>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="riskColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="riskScore" stroke="#06b6d4" fillOpacity={1} fill="url(#riskColor)" name="Risk Score %" />
                  <Line type="monotone" dataKey="nearMisses" stroke="#f59e0b" name="Near Misses" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Worker PPE & Area Violations */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Worker Safety Violations Breakdown</span>
              <span className="text-red-400 font-mono text-[10px]">TOTAL: 83</span>
            </h3>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={violationsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="type" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                  <Bar dataKey="count" fill="#ef4444" radius={[6, 6, 0, 0]} name="Violation Count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Statutory Compliance Trajectory */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 lg:col-span-2">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Statutory Compliance Improvement Trend (OISD / DGMS / Factory Act)</span>
              <span className="text-emerald-400 font-mono text-[10px]">+14.5% OVER 5 MONTHS</span>
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={complianceTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} domain={[70, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }} />
                  <Legend />
                  <Line type="monotone" dataKey="oisd" stroke="#10b981" strokeWidth={2.5} name="OISD %" />
                  <Line type="monotone" dataKey="dgms" stroke="#06b6d4" strokeWidth={2.5} name="DGMS %" />
                  <Line type="monotone" dataKey="factoryAct" stroke="#6366f1" strokeWidth={2.5} name="Factories Act %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
