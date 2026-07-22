import React, { useState } from 'react';
import { AIRecommendation } from '../types';
import {
  Sparkles,
  CheckCircle2,
  Zap,
  ArrowRight,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

interface AISafetyRecommendationsProps {
  recommendations: AIRecommendation[];
  onExecuteRecommendation: (id: string) => void;
}

export const AISafetyRecommendations: React.FC<AISafetyRecommendationsProps> = ({
  recommendations,
  onExecuteRecommendation,
}) => {
  const [executedIds, setExecutedIds] = useState<string[]>([]);

  const handleExecute = (id: string) => {
    if (!executedIds.includes(id)) {
      setExecutedIds([...executedIds, id]);
      onExecuteRecommendation(id);
    }
  };

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'Critical':
        return 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse';
      case 'High':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      default:
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-slate-100">
            AI SAFETY ACTION RECOMMENDATIONS
          </h3>
        </div>
        <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/50 px-2.5 py-0.5 rounded border border-emerald-800">
          PROACTIVE MITIGATION
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {recommendations.map((rec) => {
          const isExecuted = executedIds.includes(rec.id);

          return (
            <div
              key={rec.id}
              className={`bg-slate-950 border ${
                isExecuted ? 'border-emerald-500/40 bg-emerald-950/10' : 'border-slate-800 hover:border-cyan-500/50'
              } rounded-xl p-4 shadow-xl transition-all flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {rec.zone}
                    </span>
                    <h4 className="text-sm font-bold text-slate-100">{rec.title}</h4>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getImpactBadge(rec.impactScore)}`}>
                    {rec.impactScore} Impact
                  </span>
                </div>

                <p className="text-xs text-slate-300 mb-3 bg-slate-900/60 p-2 rounded border border-slate-800/60">
                  {rec.description}
                </p>

                <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-3">
                  <span className="text-emerald-400 font-bold">
                    Risk Reduction: -{rec.riskReductionPercent}%
                  </span>
                  <span>Difficulty: {rec.difficulty}</span>
                </div>
              </div>

              <button
                onClick={() => handleExecute(rec.id)}
                disabled={isExecuted}
                className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  isExecuted
                    ? 'bg-emerald-950 border border-emerald-700 text-emerald-300 cursor-default'
                    : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-950/50'
                }`}
              >
                {isExecuted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Action Executed</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-amber-300 animate-bounce" />
                    <span>Execute Automated Intervention</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
