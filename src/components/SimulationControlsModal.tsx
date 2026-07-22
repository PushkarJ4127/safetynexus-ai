import React from 'react';
import {
  Zap,
  Flame,
  Users,
  HeartPulse,
  Sun,
  RotateCcw,
  X,
  Play
} from 'lucide-react';

interface SimulationControlsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerScenario: (scenarioType: string) => void;
}

export const SimulationControlsModal: React.FC<SimulationControlsModalProps> = ({
  isOpen,
  onClose,
  onTriggerScenario,
}) => {
  if (!isOpen) return null;

  const scenarios = [
    {
      id: 'gas-leak',
      title: 'Simulate Toxic H2S Gas Leak in Zone B',
      description: 'Spikes Zone B H2S levels to 96 ppm with active hot work permit conflict.',
      icon: Flame,
      color: 'border-red-500/60 bg-red-950/20 text-red-300 hover:bg-red-950/40'
    },
    {
      id: 'sos-alert',
      title: 'Trigger Worker SOS Emergency Alarm',
      description: 'Fires real-time SOS distress signal from Zone B Mezzanine level.',
      icon: HeartPulse,
      color: 'border-red-500/60 bg-red-950/20 text-red-300 hover:bg-red-950/40'
    },
    {
      id: 'crowd-surge',
      title: 'Simulate Dangerous Crowd Density in Zone D',
      description: 'Triggers 45 worker cluster in robotic cell (Max capacity 15).',
      icon: Users,
      color: 'border-amber-500/60 bg-amber-950/20 text-amber-300 hover:bg-amber-950/40'
    },
    {
      id: 'weather-surge',
      title: 'Simulate Extreme Ambient Temperature Spike',
      description: 'Raises plant temperature to 42°C with 78% humidity (+28% risk boost).',
      icon: Sun,
      color: 'border-amber-500/60 bg-amber-950/20 text-amber-300 hover:bg-amber-950/40'
    },
    {
      id: 'reset',
      title: 'Reset All Telemetry to Safe Baseline',
      description: 'Restores all plant zones and sensors to optimal operating state.',
      icon: RotateCcw,
      color: 'border-cyan-500/60 bg-cyan-950/20 text-cyan-300 hover:bg-cyan-950/40'
    }
  ];

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400 animate-bounce" />
            <h3 className="text-base font-bold text-slate-100">
              HACKATHON LIVE DEMO SIMULATOR
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-950 rounded-lg transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-400 mb-4">
          Click any incident scenario to watch the SafetyNexus AI command center respond in real time.
        </p>

        <div className="space-y-3">
          {scenarios.map((sc) => {
            const Icon = sc.icon;
            return (
              <button
                key={sc.id}
                onClick={() => {
                  onTriggerScenario(sc.id);
                  onClose();
                }}
                className={`w-full text-left p-3.5 rounded-xl border ${sc.color} transition cursor-pointer flex items-center justify-between group shadow-lg`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                    <Icon className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-100">{sc.title}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{sc.description}</div>
                  </div>
                </div>
                <Play className="w-4 h-4 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
