import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Clock,
  Radio,
  Bell,
  Volume2,
  VolumeX,
  Zap,
  UserCheck,
  Building2,
  ChevronDown,
  Sparkles,
  LayoutDashboard,
  Cpu,
  Video,
  MessageSquareCode,
  LineChart,
  Award
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeAlertsCount: number;
  connectedSensors: string;
  plantSafetyScore: number;
  onOpenSimulationModal: () => void;
  alarmActive: boolean;
  setAlarmActive: (active: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  activeAlertsCount,
  connectedSensors,
  plantSafetyScore,
  onOpenSimulationModal,
  alarmActive,
  setAlarmActive,
}) => {
  const [time, setTime] = useState<string>('');
  const [selectedPlant, setSelectedPlant] = useState<string>('Tata Steel Jamshedpur - Blast Furnace 4');
  const [showPlantMenu, setShowPlantMenu] = useState<boolean>(false);

  const plants = [
    'Tata Steel Jamshedpur - Blast Furnace 4',
    'Reliance Jamnagar Refinery - Sector B',
    'ISRO Sriharikota Launch Complex - Fuel Hub',
    'Siemens Smart Manufacturing Center - Hub A',
    'Honeywell Industrial Complex - Zone 1'
  ];

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }).toUpperCase() + ' ' + now.toLocaleTimeString('en-US', { hour12: false });
      setTime(formatted + ' IST');
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-slate-950/90 backdrop-blur-md border-b border-cyan-900/40 sticky top-0 z-50 text-slate-100 shadow-2xl">
      {/* Top Ticker Status Bar */}
      <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-1.5 flex flex-wrap items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-emerald-400 font-semibold tracking-wider">
              SYSTEM LIVE :: REAL-TIME TELEMETRY FEED
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 border-l border-slate-800 pl-4 text-slate-400">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Connected Sensors:</span>
            <span className="text-cyan-300 font-mono font-medium">{connectedSensors}</span>
          </div>

          <div className="hidden lg:flex items-center gap-2 border-l border-slate-800 pl-4 text-slate-400">
            <span>Plant Health:</span>
            <span className={`font-mono font-bold ${
              plantSafetyScore < 80 ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {plantSafetyScore}% SAFETY RATING
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-slate-300 font-mono bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{time || '21 JUL 2026 10:34:44 IST'}</span>
          </div>

          <button
            onClick={onOpenSimulationModal}
            className="flex items-center gap-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium px-2.5 py-0.5 rounded text-xs transition shadow-lg shadow-cyan-950/50 cursor-pointer"
            title="Trigger mock incident scenarios to view real-time reaction"
          >
            <Zap className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
            <span>SIMULATE SCENARIO</span>
          </button>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand & Facility Selector */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="relative p-2.5 bg-slate-900 border border-cyan-500/50 rounded-xl shadow-lg shadow-cyan-500/10">
              <ShieldAlert className="w-6 h-6 text-cyan-400" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg tracking-wider bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                  SAFETYNEXUS
                </span>
                <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-bold px-1.5 py-0.5 rounded border border-cyan-500/30">
                  AI v3.4
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wider font-medium uppercase">
                Industrial Safety Intelligence Platform
              </p>
            </div>
          </div>

          {/* Plant Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowPlantMenu(!showPlantMenu)}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 transition"
            >
              <Building2 className="w-3.5 h-3.5 text-cyan-400" />
              <span className="max-w-[180px] md:max-w-[220px] truncate">{selectedPlant}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showPlantMenu && (
              <div className="absolute left-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-lg shadow-2xl z-50 py-1">
                <div className="px-3 py-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                  Select Command Facility
                </div>
                {plants.map((plant) => (
                  <button
                    key={plant}
                    onClick={() => {
                      setSelectedPlant(plant);
                      setShowPlantMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs hover:bg-cyan-950/50 hover:text-cyan-300 flex items-center justify-between transition ${
                      selectedPlant === plant ? 'bg-cyan-950/80 text-cyan-400 font-semibold border-l-2 border-cyan-400' : 'text-slate-300'
                    }`}
                  >
                    <span>{plant}</span>
                    {selectedPlant === plant && <Sparkles className="w-3 h-3 text-cyan-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Status Indicators & User Profile */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          {/* Active Alerts Badge */}
          <div className="flex items-center gap-2 bg-red-950/40 border border-red-800/60 text-red-300 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-inner">
            <Bell className="w-4 h-4 text-red-400 animate-bounce" />
            <span>{activeAlertsCount} ACTIVE ALERTS</span>
          </div>

          {/* Alarm Toggle */}
          <button
            onClick={() => setAlarmActive(!alarmActive)}
            className={`p-2 rounded-lg border text-xs font-medium transition flex items-center justify-center cursor-pointer ${
              alarmActive
                ? 'bg-amber-950/80 border-amber-600 text-amber-300 animate-pulse'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
            title={alarmActive ? "Mute Emergency Siren" : "Unmute Emergency Siren"}
          >
            {alarmActive ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-2.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow">
              RV
            </div>
            <div className="hidden lg:block text-left">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1">
                <span>Cmdr. Rajesh Verma</span>
                <UserCheck className="w-3 h-3 text-emerald-400" />
              </div>
              <div className="text-[10px] text-slate-400">Chief Safety Officer</div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Navigation Ribbon */}
      <div className="bg-slate-900/80 border-t border-slate-800/80 px-4 flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
        {[
          { id: 'dashboard', label: 'Command Center', icon: LayoutDashboard },
          { id: 'twin', label: 'Digital Twin', icon: Cpu },
          { id: 'vision', label: 'AI Vision & PPE', icon: Video },
          { id: 'rag', label: 'RAG Incident AI', icon: MessageSquareCode },
          { id: 'analytics', label: 'Advanced Analytics', icon: LineChart },
          { id: 'model', label: 'ML Performance', icon: Award },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                isActive
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
