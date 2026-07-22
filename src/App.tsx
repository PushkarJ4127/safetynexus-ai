import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { KPICards } from './components/KPICards';
import { LiveRiskMap } from './components/LiveRiskMap';
import { CompoundRiskChain } from './components/CompoundRiskChain';
import { LiveAlertCenter } from './components/LiveAlertCenter';
import { DigitalTwinView } from './components/DigitalTwinView';
import { WorkerSafetyMonitor } from './components/WorkerSafetyMonitor';
import { PPECompliancePanel } from './components/PPECompliancePanel';
import { CrowdDensityMonitor } from './components/CrowdDensityMonitor';
import { UnauthorizedEntryPanel } from './components/UnauthorizedEntryPanel';
import { WeatherRiskEngine } from './components/WeatherRiskEngine';
import { PredictiveMaintenancePanel } from './components/PredictiveMaintenancePanel';
import { RiskPredictionPanel } from './components/RiskPredictionPanel';
import { AISafetyRecommendations } from './components/AISafetyRecommendations';
import { EvacuationOptimizer } from './components/EvacuationOptimizer';
import { WorkerSOSSystem } from './components/WorkerSOSSystem';
import { RAGChatbot } from './components/RAGChatbot';
import { ComplianceAuditDashboard } from './components/ComplianceAuditDashboard';
import { AdvancedAnalyticsPage } from './components/AdvancedAnalyticsPage';
import { ModelPerformancePage } from './components/ModelPerformancePage';
import { SimulationControlsModal } from './components/SimulationControlsModal';

import {
  INITIAL_ZONES,
  COMPOUND_HAZARD_FACTORS,
  INITIAL_ALERTS,
  INITIAL_EQUIPMENT,
  INITIAL_WORKERS,
  CAMERA_FEEDS,
  CROWD_CLUSTERS,
  UNAUTHORIZED_ENTRIES,
  WEATHER_DATA,
  PREDICTIVE_MAINTENANCE,
  RISK_FORECASTS,
  AI_RECOMMENDATIONS,
  INITIAL_SOS,
  COMPLIANCE_METRICS,
  MODEL_PERFORMANCE_METRICS
} from './mockData';

import { ZoneData, AlertItem, CompoundHazardFactor, AIRecommendation } from './types';
import { CheckCircle2, AlertOctagon } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [zones, setZones] = useState<ZoneData[]>(INITIAL_ZONES);
  const [selectedZone, setSelectedZone] = useState<ZoneData | null>(INITIAL_ZONES[1]); // Zone B default
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [compoundFactors, setCompoundFactors] = useState<CompoundHazardFactor[]>(COMPOUND_HAZARD_FACTORS);
  const [equipment, setEquipment] = useState(INITIAL_EQUIPMENT);
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [cameraFeeds, setCameraFeeds] = useState(CAMERA_FEEDS);
  const [crowdClusters, setCrowdClusters] = useState(CROWD_CLUSTERS);
  const [unauthorizedEntries, setUnauthorizedEntries] = useState(UNAUTHORIZED_ENTRIES);
  const [weather, setWeather] = useState(WEATHER_DATA);
  const [predictiveMaintenance, setPredictiveMaintenance] = useState(PREDICTIVE_MAINTENANCE);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>(AI_RECOMMENDATIONS);
  const [sosRequests, setSosRequests] = useState(INITIAL_SOS);

  const [alarmActive, setAlarmActive] = useState<boolean>(true);
  const [showSimModal, setShowSimModal] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-hide toast message
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Poll Mock API telemetry every 5 seconds
  useEffect(() => {
    const fetchTelemetry = async () => {
      try {
        const res = await fetch('/api/telemetry');
        if (res.ok) {
          const data = await res.json();
          if (data.zones) {
            setZones(data.zones);
          }
        }
      } catch (err) {
        // Fallback to internal state simulation if API offline
      }
    };

    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 5000);
    return () => clearInterval(interval);
  }, []);

  // Web Audio Alarm Synthesizer when alarmActive & critical alerts present
  useEffect(() => {
    if (!alarmActive) return;
    const hasCritical = alerts.some((a) => a.severity === 'CRITICAL' && a.status === 'ACTIVE');
    if (!hasCritical) return;

    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.05, audioCtx.currentTime); // Gentle low volume siren pulse
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    } catch (e) {
      // AudioContext blocked by browser gesture policy if user has not interacted
    }
  }, [alarmActive, alerts]);

  // Handle Action Triggers from Live Map or Recommendations
  const handleExecuteAction = (actionTitle: string, zoneId: string) => {
    showToast(`⚡ Automated Action Executed: "${actionTitle}"`);

    // Lower risk score for affected zone
    setZones((prev) =>
      prev.map((z) => {
        if (z.id === zoneId) {
          return {
            ...z,
            riskScore: Math.max(25, z.riskScore - 30),
            status: z.riskScore - 30 < 40 ? 'Safe' : 'Warning',
            color: z.riskScore - 30 < 40 ? 'green' : 'yellow'
          };
        }
        return z;
      })
    );
  };

  // Resolve Alert
  const handleResolveAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: 'RESOLVED' } : a))
    );
    showToast('✅ Alert Acknowledged & Resolved');
  };

  // Neutralize Compound Factor
  const handleNeutralizeFactor = (factorId: string) => {
    showToast('⚡ Hazard Factor Neutralized');
  };

  // Scenario Simulations
  const handleTriggerScenario = (type: string) => {
    if (type === 'gas-leak') {
      setZones((prev) =>
        prev.map((z) =>
          z.id === 'zone-b'
            ? {
                ...z,
                riskScore: 98,
                status: 'Critical',
                color: 'red',
                sensors: { ...z.sensors, h2s: '96 ppm' }
              }
            : z
        )
      );
      setAlerts((prev) => [
        {
          id: `alt-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          zone: 'Zone B',
          severity: 'CRITICAL',
          title: 'SIMULATED H2S LEAK (96 ppm)',
          description: 'Critical gas leak spike detected at Blast Furnace Bay 3.',
          actionRequired: 'Immediately engage secondary ventilation blowers.',
          status: 'ACTIVE'
        },
        ...prev
      ]);
      showToast('🚨 SIMULATED SCENARIO: Critical H2S Gas Leak Triggered in Zone B!');
    } else if (type === 'sos-alert') {
      const newSos = {
        id: `sos-${Date.now()}`,
        workerName: 'Vikram Singh',
        workerId: 'W-208',
        location: 'Zone B - Mezzanine L2',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'ACTIVE' as const,
        responseTeamAssigned: 'Beta Emergency Rescue Squad',
        heartRate: 136
      };
      setSosRequests((prev) => [newSos, ...prev]);
      showToast('🆘 WORKER SOS EMERGENCY DISTRESS ALARM FIRED!');
    } else if (type === 'reset') {
      setZones(INITIAL_ZONES);
      setAlerts(INITIAL_ALERTS);
      showToast('🔄 All telemetry restored to baseline.');
    }
  };

  // Calculate Plant Safety Score
  const currentSafetyScore = Math.floor(
    zones.reduce((acc, z) => acc + (100 - z.riskScore), 0) / zones.length
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeAlertsCount={alerts.filter((a) => a.status === 'ACTIVE').length}
        connectedSensors="1,428 / 1,430"
        plantSafetyScore={currentSafetyScore}
        onOpenSimulationModal={() => setShowSimModal(true)}
        alarmActive={alarmActive}
        setAlarmActive={setAlarmActive}
      />

      {/* Main Content Viewport */}
      <main className="p-4 md:p-6 max-w-[1800px] mx-auto space-y-6">
        {/* TAB 1: COMMAND CENTER DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* KPI Cards Strip */}
            <KPICards
              safetyScore={currentSafetyScore}
              activeHighRisks={zones.filter((z) => z.riskScore > 70).length}
              workersOnSite={342}
              activePermits={18}
              permitConflicts={2}
              compliancePercent={COMPLIANCE_METRICS.oisdCompliancePercent}
              criticalZones={zones.filter((z) => z.status === 'Critical' || z.status === 'High Risk').map((z) => z.name)}
            />

            {/* Main Interactive Row: Live Risk Map & Live Alert Center */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <LiveRiskMap
                  zones={zones}
                  selectedZone={selectedZone}
                  onSelectZone={(z) => setSelectedZone(z)}
                  onExecuteAction={handleExecuteAction}
                />
              </div>

              <div>
                <LiveAlertCenter
                  alerts={alerts}
                  onResolveAlert={handleResolveAlert}
                />
              </div>
            </div>

            {/* Compound Risk Chain & Weather Engine */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <CompoundRiskChain
                  factors={compoundFactors}
                  onNeutralizeFactor={handleNeutralizeFactor}
                  onResetChain={() => setCompoundFactors(COMPOUND_HAZARD_FACTORS)}
                />
              </div>

              <div>
                <WeatherRiskEngine weather={weather} />
              </div>
            </div>

            {/* Predictive Maintenance & Risk Forecast */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RiskPredictionPanel forecasts={RISK_FORECASTS} />
              <AISafetyRecommendations
                recommendations={recommendations}
                onExecuteRecommendation={(id) => handleExecuteAction('Recommendation Executed', 'zone-b')}
              />
            </div>

            {/* Evacuation & SOS System Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <EvacuationOptimizer
                onTriggerEvacuationSiren={() => showToast('🚨 PLANTWIDE EMERGENCY EVACUATION SIREN ENGAGED!')}
              />
              <WorkerSOSSystem
                sosRequests={sosRequests}
                onDispatchTeam={(id) => showToast('🚑 Emergency Rapid Response Unit Dispatched to Zone B')}
              />
            </div>
          </div>
        )}

        {/* TAB 2: DIGITAL TWIN VIEW */}
        {activeTab === 'twin' && (
          <div className="space-y-6">
            <DigitalTwinView
              equipment={equipment}
              onInspectEquipment={(id) => showToast('🔧 Equipment Telemetry Diagnostic Opened')}
            />
            <PredictiveMaintenancePanel
              items={predictiveMaintenance}
              onScheduleMaintenance={(id) => showToast('📋 Work Order Scheduled in SAP PM System')}
            />
          </div>
        )}

        {/* TAB 3: AI VISION & WORKER SAFETY */}
        {activeTab === 'vision' && (
          <div className="space-y-6">
            <PPECompliancePanel cameraFeeds={cameraFeeds} />
            <WorkerSafetyMonitor
              workers={workers}
              sosActiveCount={sosRequests.filter((s) => s.status === 'ACTIVE').length}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CrowdDensityMonitor clusters={crowdClusters} />
              <UnauthorizedEntryPanel
                entries={unauthorizedEntries}
                onLockdownGate={(id) => showToast('🔒 Perimeter Access Gate Locked Remotely')}
              />
            </div>
          </div>
        )}

        {/* TAB 4: RAG INCIDENT AI CHATBOT */}
        {activeTab === 'rag' && (
          <div className="space-y-6">
            <RAGChatbot />
            <ComplianceAuditDashboard metrics={COMPLIANCE_METRICS} />
          </div>
        )}

        {/* TAB 5: ADVANCED ANALYTICS */}
        {activeTab === 'analytics' && <AdvancedAnalyticsPage />}

        {/* TAB 6: MODEL PERFORMANCE & ROI */}
        {activeTab === 'model' && <ModelPerformancePage metrics={MODEL_PERFORMANCE_METRICS} />}
      </main>

      {/* Simulation Modal */}
      <SimulationControlsModal
        isOpen={showSimModal}
        onClose={() => setShowSimModal(false)}
        onTriggerScenario={handleTriggerScenario}
      />

      {/* Floating Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border-2 border-cyan-500/80 text-cyan-200 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-cyan-400" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
