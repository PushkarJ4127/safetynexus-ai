import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CompoundHazardFactor } from '../types';
import {
  Flame,
  Wind,
  Wrench,
  ThermometerSun,
  Plus,
  ArrowRight,
  ShieldAlert,
  Zap,
  Check,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';

interface CompoundRiskChainProps {
  factors: CompoundHazardFactor[];
  onNeutralizeFactor: (factorId: string) => void;
  onResetChain: () => void;
}

export const CompoundRiskChain: React.FC<CompoundRiskChainProps> = ({
  factors,
  onNeutralizeFactor,
  onResetChain,
}) => {
  const [neutralizedIds, setNeutralizedIds] = useState<string[]>([]);

  const handleNeutralize = (id: string) => {
    if (!neutralizedIds.includes(id)) {
      setNeutralizedIds([...neutralizedIds, id]);
      onNeutralizeFactor(id);
    }
  };

  const handleReset = () => {
    setNeutralizedIds([]);
    onResetChain();
  };

  // Base score 15 + active factor risk additions
  const activeFactors = factors.filter((f) => !neutralizedIds.includes(f.id));
  const totalRiskScore = Math.min(
    98,
    15 + activeFactors.reduce((acc, curr) => acc + curr.riskAddition, 0)
  );

  const getIcon = (name: string) => {
    switch (name) {
      case 'Wind':
        return <Wind className="w-5 h-5 text-cyan-400" />;
      case 'Flame':
        return <Flame className="w-5 h-5 text-amber-400" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5 text-indigo-400" />;
      default:
        return <ThermometerSun className="w-5 h-5 text-red-400" />;
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-950/60 border border-red-800 rounded-xl">
            <ShieldAlert className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <span>COMPOUND RISK CHAIN ENGINE</span>
              <span className="bg-red-500/20 text-red-300 text-[10px] font-mono px-2 py-0.5 rounded border border-red-500/30">
                ZONE B HAZARD MATRIX
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Interactive hazard multiplication chain showing why Zone B has escalated to Critical Risk.
            </p>
          </div>
        </div>

        {neutralizedIds.length > 0 && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-cyan-500/40 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Factors</span>
          </button>
        )}
      </div>

      {/* Chain Flow Visualization */}
      <div className="flex flex-col xl:flex-row items-center justify-between gap-4 mb-6">
        {factors.map((factor, index) => {
          const isNeutralized = neutralizedIds.includes(factor.id);

          return (
            <React.Fragment key={factor.id}>
              {/* Hazard Factor Card */}
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: isNeutralized ? 0.5 : 1, scale: 1 }}
                className={`flex-1 w-full bg-slate-950 border ${
                  isNeutralized
                    ? 'border-slate-800 opacity-60'
                    : 'border-cyan-500/30 hover:border-cyan-400 shadow-xl shadow-cyan-950/20'
                } rounded-xl p-4 relative overflow-hidden transition-all`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                      {getIcon(factor.iconName)}
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">
                        Factor #{index + 1}
                      </div>
                      <div className="text-sm font-bold text-slate-100">{factor.title}</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/40">
                    +{factor.riskAddition}% Risk
                  </span>
                </div>

                <div className="text-xs text-slate-400 mb-3 bg-slate-900/60 p-2 rounded border border-slate-800/60">
                  {factor.value}
                </div>

                <button
                  onClick={() => handleNeutralize(factor.id)}
                  disabled={isNeutralized}
                  className={`w-full py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    isNeutralized
                      ? 'bg-emerald-950/40 border border-emerald-800/60 text-emerald-400 cursor-default'
                      : 'bg-slate-900 hover:bg-cyan-950/80 border border-slate-700 hover:border-cyan-500 text-slate-200 hover:text-cyan-300'
                  }`}
                >
                  {isNeutralized ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Neutralized</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>Neutralize Risk Factor</span>
                    </>
                  )}
                </button>
              </motion.div>

              {/* Linking Operator Icon (Plus or Arrow) */}
              {index < factors.length - 1 && (
                <div className="hidden xl:flex items-center justify-center p-2 rounded-full bg-slate-950 border border-slate-800 text-slate-400 font-bold">
                  <Plus className="w-4 h-4 text-cyan-400" />
                </div>
              )}
            </React.Fragment>
          );
        })}

        {/* Equals Sign */}
        <div className="hidden xl:flex items-center justify-center p-2 rounded-full bg-slate-950 border border-slate-800 text-slate-400 font-bold">
          <ArrowRight className="w-5 h-5 text-amber-400 animate-pulse" />
        </div>

        {/* Resulting Compound Score Display */}
        <motion.div
          layout
          className={`w-full xl:w-72 bg-gradient-to-br ${
            totalRiskScore > 75
              ? 'from-red-950/80 via-slate-950 to-slate-900 border-red-500/60 shadow-red-950/50'
              : totalRiskScore > 40
              ? 'from-amber-950/80 via-slate-950 to-slate-900 border-amber-500/60 shadow-amber-950/50'
              : 'from-emerald-950/80 via-slate-950 to-slate-900 border-emerald-500/60 shadow-emerald-950/50'
          } border-2 rounded-xl p-4 shadow-2xl flex flex-col justify-between`}
        >
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-400 uppercase">Compound Result</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                totalRiskScore > 75
                  ? 'bg-red-500/20 text-red-300 border-red-500/40 animate-pulse'
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              }`}>
                {totalRiskScore > 75 ? 'CRITICAL RISK' : 'STABILIZED'}
              </span>
            </div>

            <div className="text-3xl font-black font-mono my-2 flex items-baseline gap-1">
              <span className={totalRiskScore > 75 ? 'text-red-400' : 'text-emerald-400'}>
                {totalRiskScore}%
              </span>
              <span className="text-xs font-normal text-slate-400">Total Hazard</span>
            </div>

            <p className="text-[11px] text-slate-300 line-clamp-2">
              {totalRiskScore > 75
                ? 'High gas levels combined with active welding sparks present imminent flammability hazard.'
                : 'Hazard factors neutralized. Risk levels within permissible operating limits.'}
            </p>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between font-mono">
            <span>MULTIPLIER: {activeFactors.length > 1 ? '1.85x' : '1.0x'}</span>
            <span>ALGORITHM: BAYESIAN-AI</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
