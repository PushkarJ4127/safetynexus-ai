export type ZoneSeverity = 'Safe' | 'Warning' | 'High Risk' | 'Critical';
export type ZoneColor = 'green' | 'yellow' | 'orange' | 'red';

export interface ZoneData {
  id: string;
  name: string;
  label: string;
  status: ZoneSeverity;
  riskScore: number; // 0 - 100
  color: ZoneColor;
  workers: number;
  permits: number;
  sensors: {
    co2: string;
    h2s: string;
    temp: string;
    noise: string;
  };
  activities: string[];
}

export interface CompoundHazardFactor {
  id: string;
  title: string;
  type: 'sensor' | 'permit' | 'maintenance' | 'weather';
  value: string;
  riskAddition: number;
  iconName: string;
}

export interface AlertItem {
  id: string;
  timestamp: string;
  zone: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
  actionRequired: string;
  status: 'ACTIVE' | 'RESOLVED' | 'IN_PROGRESS';
  cameraFeedUrl?: string;
}

export interface EquipmentHealth {
  id: string;
  name: string;
  zone: string;
  healthPercent: number; // 0 - 100
  status: 'Normal' | 'Warning' | 'Critical';
  temperature: string;
  pressure: string;
  vibration: string;
  rpm?: string;
  lastInspection: string;
}

export interface WorkerInfo {
  id: string;
  name: string;
  role: string;
  zone: string;
  ppeCompliance: {
    helmet: boolean;
    mask: boolean;
    vest: boolean;
    boots: boolean;
  };
  fatigueIndex: number; // 0 - 100
  restrictedAreaViolation: boolean;
  sosActive: boolean;
}

export interface CameraFeed {
  id: string;
  name: string;
  zone: string;
  helmetCompliance: number;
  maskCompliance: number;
  vestCompliance: number;
  activeViolations: number;
  detectedWorkers: {
    workerId: string;
    label: string;
    hasHelmet: boolean;
    hasVest: boolean;
    status: 'COMPLIANT' | 'VIOLATION';
    box: { top: number; left: number; width: number; height: number };
  }[];
}

export interface CrowdCluster {
  id: string;
  zone: string;
  locationLabel: string;
  workerCount: number;
  densityLevel: 'Low' | 'Medium' | 'High' | 'Dangerous';
  maxAllowed: number;
  hazardProximity: string;
}

export interface UnauthorizedEntry {
  id: string;
  workerId: string;
  workerName: string;
  zoneEntered: string;
  timestamp: string;
  threatLevel: 'HIGH' | 'CRITICAL' | 'MODERATE';
  status: 'FLAGGED' | 'INTERCEPTED' | 'DISMISSED';
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  stormProbability: number;
  weatherImpactScore: number; // +18%
  reasoning: string;
}

export interface PredictiveMaintenanceItem {
  id: string;
  equipmentId: string;
  name: string;
  zone: string;
  healthPercent: number;
  failureProbability: number; // 0 - 100%
  daysUntilFailure: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  confidenceScore: number;
}

export interface RiskForecast {
  timeframe: '24 Hours' | '48 Hours' | '72 Hours';
  zonePredictions: {
    zone: string;
    predictedRiskPercent: number;
    trend: 'UP' | 'DOWN' | 'STABLE';
    confidenceScore: number;
    primaryDriver: string;
  }[];
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  zone: string;
  impactScore: 'High' | 'Critical' | 'Medium';
  riskReductionPercent: number;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  status: 'PENDING' | 'EXECUTED';
}

export interface SOSRequest {
  id: string;
  workerName: string;
  workerId: string;
  location: string;
  timestamp: string;
  status: 'ACTIVE' | 'DISPATCHED' | 'RESOLVED';
  responseTeamAssigned: string;
  heartRate?: number;
}

export interface ComplianceMetrics {
  oisdCompliancePercent: number;
  dgmsCompliancePercent: number;
  factoryActCompliancePercent: number;
  pendingViolationsCount: number;
  auditReadinessScore: number;
}

export interface ModelPerformanceData {
  accuracyScore: number; // e.g. 95.2%
  falseNegativeRate: number; // e.g. 2.8%
  detectionLeadTimeHours: number; // e.g. 2.4 hrs
  precision: number; // e.g. 94.1%
  recall: number; // e.g. 97.3%
  f1Score: number; // e.g. 95.68%
  projectedRiskReductionPercent: number; // e.g. 42%
  livesProtected: number;
  incidentsPrevented: number;
  financialLossAvoidedUsd: string;
  complianceImprovementPercent: number;
}
