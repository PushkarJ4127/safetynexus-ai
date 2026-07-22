import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { RiskForecast } from '../types';
import { TrendingUp, Clock, AlertTriangle, ShieldCheck } from 'lucide-react';

interface RiskPredictionPanelProps {
  forecasts: RiskForecast[];
}

export const RiskPredictionPanel: React.FC<RiskPredictionPanelProps> = ({ forecasts }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'24 Hours' | '48 Hours' | '72 Hours'>('24 Hours');

  const activeForecast = forecasts.find((f) => f.timeframe === selectedTimeframe) || forecasts[0];

  const chartData = activeForecast.zonePredictions.map((zp) => ({
    zone: zp.zone,
    risk: zp.predictedRiskPercent,
    confidence: zp.confidenceScore,
    driver: zp.primaryDriver
  }));

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-bold text-slate-100">
            PROBABILISTIC ZONE RISK FORECAST
          </h3>
        </div>

        {/* Timeframe selector tabs */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
          {(['24 Hours', '48 Hours', '72 Hours'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setSelectedTimeframe(tf)}
              className={`px-3 py-1 rounded-md font-semibold transition cursor-pointer ${
                selectedTimeframe === tf
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Chart View */}
      <div className="h-56 w-full mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="zone" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} tickLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px' }}
              formatter={(value: any) => [`${value}% Predicted Risk`, 'Risk Score']}
            />
            <Bar dataKey="risk" radius={[6, 6, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.risk > 80 ? '#ef4444' : entry.risk > 50 ? '#f59e0b' : '#10b981'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Zone Drivers Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {activeForecast.zonePredictions.map((zp) => (
          <div key={zp.zone} className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono font-bold text-cyan-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                {zp.zone}
              </span>
              <span className={`font-mono font-bold text-xs ${
                zp.predictedRiskPercent > 80 ? 'text-red-400' : 'text-amber-400'
              }`}>
                {zp.predictedRiskPercent}% Probable Risk
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">{zp.primaryDriver}</p>
            <div className="text-[10px] text-slate-500 font-mono mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <span>Model Confidence: {zp.confidenceScore}%</span>
              <span className="text-cyan-400 font-semibold">{zp.trend === 'UP' ? '▲ Escalating' : '▼ Stabilizing'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
