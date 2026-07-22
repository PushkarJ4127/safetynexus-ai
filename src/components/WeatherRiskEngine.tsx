import React from 'react';
import { WeatherData } from '../types';
import {
  Sun,
  Wind,
  Droplets,
  CloudLightning,
  TrendingUp,
  ThermometerSun,
  Info
} from 'lucide-react';

interface WeatherRiskEngineProps {
  weather: WeatherData;
}

export const WeatherRiskEngine: React.FC<WeatherRiskEngineProps> = ({ weather }) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Sun className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-slate-100">
            WEATHER-AWARE SAFETY RISK ENGINE
          </h3>
        </div>
        <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/50 px-2.5 py-0.5 rounded border border-amber-800">
          +{weather.weatherImpactScore}% RISK BOOST
        </span>
      </div>

      {/* Weather Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <ThermometerSun className="w-3.5 h-3.5 text-amber-400" /> Temperature
          </div>
          <div className="text-xl font-bold font-mono text-slate-100 mt-1">{weather.temperature}°C</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-cyan-400" /> Humidity
          </div>
          <div className="text-xl font-bold font-mono text-slate-100 mt-1">{weather.humidity}%</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <Wind className="w-3.5 h-3.5 text-indigo-400" /> Wind Speed
          </div>
          <div className="text-xl font-bold font-mono text-slate-100 mt-1">{weather.windSpeed} km/h</div>
        </div>

        <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
          <div className="text-[10px] text-slate-400 flex items-center gap-1">
            <CloudLightning className="w-3.5 h-3.5 text-purple-400" /> Storm Prob.
          </div>
          <div className="text-xl font-bold font-mono text-purple-400 mt-1">{weather.stormProbability}%</div>
        </div>
      </div>

      {/* AI Reasoning Factor */}
      <div className="bg-amber-950/30 border border-amber-500/40 p-3 rounded-xl text-xs text-amber-200">
        <div className="font-bold flex items-center gap-1.5 mb-1 text-amber-300">
          <Info className="w-4 h-4 text-amber-400" />
          <span>Compound Weather Impact Model</span>
        </div>
        <p className="leading-relaxed">{weather.reasoning}</p>
      </div>
    </div>
  );
};
