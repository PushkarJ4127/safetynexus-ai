import {
  ZoneData,
  AlertItem,
  EquipmentHealth,
  WorkerInfo,
  CameraFeed,
  CrowdCluster,
  UnauthorizedEntry,
  WeatherData,
  PredictiveMaintenanceItem,
  RiskForecast,
  AIRecommendation,
  SOSRequest,
  ComplianceMetrics,
  ModelPerformanceData,
  CompoundHazardFactor
} from './types';

export const INITIAL_ZONES: ZoneData[] = [
  {
    id: 'zone-a',
    name: 'Zone A',
    label: 'Raw Material Storage & Silos',
    status: 'Safe',
    riskScore: 18,
    color: 'green',
    workers: 42,
    permits: 2,
    sensors: { co2: '380 ppm', h2s: '0 ppm', temp: '28°C', noise: '68 dB' },
    activities: ['Conveyor Maintenance', 'Dust Extraction Inspection']
  },
  {
    id: 'zone-b',
    name: 'Zone B',
    label: 'Blast Furnace & Heavy Smelting',
    status: 'Critical',
    riskScore: 92,
    color: 'red',
    workers: 24,
    permits: 3,
    sensors: { co2: '620 ppm', h2s: '82 ppm', temp: '48°C', noise: '94 dB' },
    activities: ['Hot Work Welding #HW-402', 'Pipeline Flange Tightening', 'Gas Scrubber Maintenance']
  },
  {
    id: 'zone-c',
    name: 'Zone C',
    label: 'Chemical Processing & Refining',
    status: 'Warning',
    riskScore: 54,
    color: 'yellow',
    workers: 38,
    permits: 4,
    sensors: { co2: '440 ppm', h2s: '12 ppm', temp: '34°C', noise: '76 dB' },
    activities: ['Acid Tank Transfill', 'Confined Space Vessel Entry #CS-109']
  },
  {
    id: 'zone-d',
    name: 'Zone D',
    label: 'Robotic Assembly & Packaging',
    status: 'High Risk',
    riskScore: 78,
    color: 'orange',
    workers: 68,
    permits: 5,
    sensors: { co2: '410 ppm', h2s: '2 ppm', temp: '31°C', noise: '82 dB' },
    activities: ['Robotic Arm Calibration', 'Overcrowded Staging Floor']
  },
  {
    id: 'zone-e',
    name: 'Zone E',
    label: 'High Voltage Substation 220kV',
    status: 'Safe',
    riskScore: 24,
    color: 'green',
    workers: 14,
    permits: 1,
    sensors: { co2: '390 ppm', h2s: '0 ppm', temp: '30°C', noise: '58 dB' },
    activities: ['Transformer Thermal Imaging']
  },
  {
    id: 'zone-f',
    name: 'Zone F',
    label: 'Logistics & Fuel Tanker Docks',
    status: 'Warning',
    riskScore: 48,
    color: 'yellow',
    workers: 52,
    permits: 3,
    sensors: { co2: '490 ppm', h2s: '8 ppm', temp: '36°C', noise: '80 dB' },
    activities: ['LPG Loading Dock Transfer', 'Static Discharge Ground Check']
  }
];

export const COMPOUND_HAZARD_FACTORS: CompoundHazardFactor[] = [
  {
    id: 'factor-1',
    title: 'Gas Level High (H2S 82 ppm)',
    type: 'sensor',
    value: 'Exceeds OISD Safety Limit (20 ppm)',
    riskAddition: 35,
    iconName: 'Wind'
  },
  {
    id: 'factor-2',
    title: 'Hot Work Permit Active (#HW-402)',
    type: 'permit',
    value: 'TIG Welding Arc Torch Operational',
    riskAddition: 30,
    iconName: 'Flame'
  },
  {
    id: 'factor-3',
    title: 'Maintenance Flange Unsealed',
    type: 'maintenance',
    value: 'Gas Conduit Secondary Seal Open',
    riskAddition: 27,
    iconName: 'Wrench'
  }
];

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alt-001',
    timestamp: '10:34:12 AM',
    zone: 'Zone B',
    severity: 'CRITICAL',
    title: 'Gas Leak + Hot Work Permit Conflict',
    description: 'H2S concentration spiked to 82 ppm while active TIG welding permit #HW-402 is logged at Furnace Bay 3.',
    actionRequired: 'Immediately revoke Hot Work Permit #HW-402 and engage Zone B secondary ventilation purge.',
    status: 'ACTIVE'
  },
  {
    id: 'alt-002',
    timestamp: '10:31:05 AM',
    zone: 'Zone D',
    severity: 'HIGH',
    title: 'Crowd Density Threshold Exceeded',
    description: 'Camera CAM-04 detected 38 workers in 50m² hazardous robotic staging cell (Max limit: 15 workers).',
    actionRequired: 'Dispatch Floor Supervisor to disperse non-essential staging team.',
    status: 'ACTIVE'
  },
  {
    id: 'alt-003',
    timestamp: '10:28:40 AM',
    zone: 'Zone C',
    severity: 'MEDIUM',
    title: 'Permit Conflict Detected',
    description: 'Acid transfill activity overlaps with confined space entry permit #CS-109 within 10 meter radius.',
    actionRequired: 'Pause transfill pump until vessel inspection completes.',
    status: 'ACTIVE'
  },
  {
    id: 'alt-004',
    timestamp: '10:15:22 AM',
    zone: 'Zone F',
    severity: 'LOW',
    title: 'Tanker Static Earthing Resistance High',
    description: 'Grounding sensor G-02 reporting 12 Ohms (Threshold < 5 Ohms) during LPG transfer.',
    actionRequired: 'Re-seat earthing clamp on LPG Tanker #KA-04-E-2011.',
    status: 'RESOLVED'
  }
];

export const INITIAL_EQUIPMENT: EquipmentHealth[] = [
  {
    id: 'eq-BF04',
    name: 'Blast Furnace #4 Pressure Release Valve',
    zone: 'Zone B',
    healthPercent: 34,
    status: 'Critical',
    temperature: '485 °C',
    pressure: '92 bar',
    vibration: '8.4 mm/s (High)',
    lastInspection: '2 Hours Ago'
  },
  {
    id: 'eq-TURB1',
    name: 'Main Steam Turbine Generator #1',
    zone: 'Zone E',
    healthPercent: 96,
    status: 'Normal',
    temperature: '62 °C',
    pressure: '14 bar',
    rpm: '3,000 RPM',
    vibration: '1.2 mm/s',
    lastInspection: 'Yesterday'
  },
  {
    id: 'eq-PUMP-C',
    name: 'Chemical Scrubber Acid Pump B',
    zone: 'Zone C',
    healthPercent: 68,
    status: 'Warning',
    temperature: '78 °C',
    pressure: '28 bar',
    vibration: '4.8 mm/s',
    lastInspection: '3 Days Ago'
  },
  {
    id: 'eq-ROBOT-D',
    name: 'Robotic Welding Arm #7',
    zone: 'Zone D',
    healthPercent: 88,
    status: 'Normal',
    temperature: '42 °C',
    pressure: 'N/A',
    vibration: '2.1 mm/s',
    lastInspection: '4 Hours Ago'
  }
];

export const INITIAL_WORKERS: WorkerInfo[] = [
  {
    id: 'W-104',
    name: 'Amit Sharma',
    role: 'Senior Welding Specialist',
    zone: 'Zone B',
    ppeCompliance: { helmet: true, mask: true, vest: true, boots: true },
    fatigueIndex: 72,
    restrictedAreaViolation: false,
    sosActive: false
  },
  {
    id: 'W-208',
    name: 'Vikram Singh',
    role: 'Maintenance Technician',
    zone: 'Zone B',
    ppeCompliance: { helmet: false, mask: true, vest: true, boots: true },
    fatigueIndex: 45,
    restrictedAreaViolation: true,
    sosActive: false
  },
  {
    id: 'W-312',
    name: 'Rohan Mehta',
    role: 'Chemical Handling Specialist',
    zone: 'Zone C',
    ppeCompliance: { helmet: true, mask: false, vest: true, boots: true },
    fatigueIndex: 88,
    restrictedAreaViolation: false,
    sosActive: false
  },
  {
    id: 'W-009',
    name: 'Priya Nair',
    role: 'Safety Inspector',
    zone: 'Zone D',
    ppeCompliance: { helmet: true, mask: true, vest: true, boots: true },
    fatigueIndex: 22,
    restrictedAreaViolation: false,
    sosActive: false
  }
];

export const CAMERA_FEEDS: CameraFeed[] = [
  {
    id: 'cam-01',
    name: 'CAM-B01 (Blast Furnace Bay 3)',
    zone: 'Zone B',
    helmetCompliance: 84,
    maskCompliance: 90,
    vestCompliance: 96,
    activeViolations: 2,
    detectedWorkers: [
      {
        workerId: 'W-104',
        label: 'Worker #104 (Amit)',
        hasHelmet: true,
        hasVest: true,
        status: 'COMPLIANT',
        box: { top: 20, left: 15, width: 28, height: 50 }
      },
      {
        workerId: 'W-208',
        label: 'Worker #208 (NO HELMET)',
        hasHelmet: false,
        hasVest: true,
        status: 'VIOLATION',
        box: { top: 25, left: 55, width: 30, height: 52 }
      }
    ]
  },
  {
    id: 'cam-02',
    name: 'CAM-C04 (Chemical Acid Storage)',
    zone: 'Zone C',
    helmetCompliance: 92,
    maskCompliance: 68,
    vestCompliance: 94,
    activeViolations: 1,
    detectedWorkers: [
      {
        workerId: 'W-312',
        label: 'Worker #312 (NO MASK)',
        hasHelmet: true,
        hasVest: true,
        status: 'VIOLATION',
        box: { top: 30, left: 35, width: 25, height: 48 }
      }
    ]
  }
];

export const CROWD_CLUSTERS: CrowdCluster[] = [
  {
    id: 'cluster-1',
    zone: 'Zone D',
    locationLabel: 'Robotic Staging Line #4',
    workerCount: 38,
    densityLevel: 'Dangerous',
    maxAllowed: 15,
    hazardProximity: 'High Voltage Conveyor & Robotic Arm Arc Zone'
  },
  {
    id: 'cluster-2',
    zone: 'Zone B',
    locationLabel: 'Furnace Mezzanine Level 2',
    workerCount: 24,
    densityLevel: 'High',
    maxAllowed: 20,
    hazardProximity: 'H2S Gas Line Vent'
  },
  {
    id: 'cluster-3',
    zone: 'Zone F',
    locationLabel: 'Loading Terminal Gate 2',
    workerCount: 18,
    densityLevel: 'Medium',
    maxAllowed: 25,
    hazardProximity: 'LPG Transfer Valve'
  }
];

export const UNAUTHORIZED_ENTRIES: UnauthorizedEntry[] = [
  {
    id: 'sec-801',
    workerId: 'W-208',
    workerName: 'Vikram Singh',
    zoneEntered: 'Zone B - High Gas Enclosure',
    timestamp: '10:32:15 AM',
    threatLevel: 'CRITICAL',
    status: 'FLAGGED'
  },
  {
    id: 'sec-802',
    workerId: 'EXT-994',
    workerName: 'Contractor Unregistered Badge',
    zoneEntered: 'Zone E - 220kV Transformer Cell',
    timestamp: '10:12:44 AM',
    threatLevel: 'HIGH',
    status: 'INTERCEPTED'
  }
];

export const WEATHER_DATA: WeatherData = {
  temperature: 38,
  humidity: 78,
  windSpeed: 24,
  windDirection: 'South-West',
  stormProbability: 65,
  weatherImpactScore: 18,
  reasoning: 'High Ambient Heat (38°C) + Methane Accumulation lowers flammability threshold by 18%, escalating Zone B gas leak volatility.'
};

export const PREDICTIVE_MAINTENANCE: PredictiveMaintenanceItem[] = [
  {
    id: 'pm-101',
    equipmentId: 'eq-BF04',
    name: 'Blast Furnace Valve #4 Flange Gasket',
    zone: 'Zone B',
    healthPercent: 34,
    failureProbability: 87,
    daysUntilFailure: 1.5,
    riskLevel: 'CRITICAL',
    confidenceScore: 94.8
  },
  {
    id: 'pm-102',
    equipmentId: 'eq-PUMP-C',
    name: 'Chemical Acid Scrubber Impeller',
    zone: 'Zone C',
    healthPercent: 62,
    failureProbability: 42,
    daysUntilFailure: 6.0,
    riskLevel: 'HIGH',
    confidenceScore: 91.2
  },
  {
    id: 'pm-103',
    equipmentId: 'eq-CONV-A',
    name: 'Silo Conveyor Motor Bearing #2',
    zone: 'Zone A',
    healthPercent: 78,
    failureProbability: 18,
    daysUntilFailure: 14.0,
    riskLevel: 'MEDIUM',
    confidenceScore: 88.5
  }
];

export const RISK_FORECASTS: RiskForecast[] = [
  {
    timeframe: '24 Hours',
    zonePredictions: [
      { zone: 'Zone B', predictedRiskPercent: 87, trend: 'UP', confidenceScore: 94, primaryDriver: 'Scheduled High Temperature Smelt Cycle + High Heat Weather' },
      { zone: 'Zone D', predictedRiskPercent: 72, trend: 'STABLE', confidenceScore: 91, primaryDriver: 'High Shift Workforce Shift Handover Shift Density' },
      { zone: 'Zone C', predictedRiskPercent: 58, trend: 'UP', confidenceScore: 89, primaryDriver: 'Acid Tank Refill Pressure Spike' },
      { zone: 'Zone F', predictedRiskPercent: 42, trend: 'DOWN', confidenceScore: 92, primaryDriver: 'LPG Tanker Unloading Completion' }
    ]
  },
  {
    timeframe: '48 Hours',
    zonePredictions: [
      { zone: 'Zone B', predictedRiskPercent: 62, trend: 'DOWN', confidenceScore: 88, primaryDriver: 'Post Flange Gasket Servicing Stabilization' },
      { zone: 'Zone D', predictedRiskPercent: 48, trend: 'DOWN', confidenceScore: 86, primaryDriver: 'Robotic Line Automated Balancing' },
      { zone: 'Zone C', predictedRiskPercent: 74, trend: 'UP', confidenceScore: 90, primaryDriver: 'Secondary Reactor Vessel Flush' },
      { zone: 'Zone A', predictedRiskPercent: 25, trend: 'STABLE', confidenceScore: 95, primaryDriver: 'Normal Conveyor Load' }
    ]
  },
  {
    timeframe: '72 Hours',
    zonePredictions: [
      { zone: 'Zone B', predictedRiskPercent: 28, trend: 'DOWN', confidenceScore: 92, primaryDriver: 'Full Safety Clearance' },
      { zone: 'Zone C', predictedRiskPercent: 32, trend: 'DOWN', confidenceScore: 89, primaryDriver: 'Scrubber System Re-balancing' },
      { zone: 'Zone E', predictedRiskPercent: 18, trend: 'STABLE', confidenceScore: 96, primaryDriver: 'Substation Load Normalization' }
    ]
  }
];

export const AI_RECOMMENDATIONS: AIRecommendation[] = [
  {
    id: 'rec-01',
    title: 'Increase Zone B Purging Fan Ventilation',
    description: 'Set secondary exhaust blowers to 100% capacity to clear H2S gas accumulation (currently at 82 ppm).',
    zone: 'Zone B',
    impactScore: 'Critical',
    riskReductionPercent: 34,
    difficulty: 'Easy',
    status: 'PENDING'
  },
  {
    id: 'rec-02',
    title: 'Suspend Hot Work Permit #HW-402',
    description: 'Revoke active TIG welding authorization immediately due to explosive gas threshold breach.',
    zone: 'Zone B',
    impactScore: 'Critical',
    riskReductionPercent: 28,
    difficulty: 'Easy',
    status: 'PENDING'
  },
  {
    id: 'rec-03',
    title: 'Reduce Workforce Density in Staging Cell 4',
    description: 'Re-route 20 non-essential staging personnel from Zone D to Packaging Hub 2.',
    zone: 'Zone D',
    impactScore: 'High',
    riskReductionPercent: 18,
    difficulty: 'Easy',
    status: 'PENDING'
  },
  {
    id: 'rec-04',
    title: 'Inspect Furnace Release Valve #4 Flange',
    description: 'Deploy ultrasonic leak detector team to verify gasket seal integrity on Pressure Valve #4.',
    zone: 'Zone B',
    impactScore: 'High',
    riskReductionPercent: 22,
    difficulty: 'Moderate',
    status: 'PENDING'
  }
];

export const INITIAL_SOS: SOSRequest[] = [
  {
    id: 'sos-101',
    workerName: 'Rajesh Kumar',
    workerId: 'W-902',
    location: 'Zone B - Furnace Mezzanine L2',
    timestamp: '10:32:04 AM',
    status: 'ACTIVE',
    responseTeamAssigned: 'Alpha Rapid Emergency Response Unit',
    heartRate: 128
  }
];

export const COMPLIANCE_METRICS: ComplianceMetrics = {
  oisdCompliancePercent: 94.2,
  dgmsCompliancePercent: 91.8,
  factoryActCompliancePercent: 98.4,
  pendingViolationsCount: 3,
  auditReadinessScore: 94.5
};

export const MODEL_PERFORMANCE_METRICS: ModelPerformanceData = {
  accuracyScore: 95.2,
  falseNegativeRate: 2.8,
  detectionLeadTimeHours: 2.4,
  precision: 94.1,
  recall: 97.3,
  f1Score: 95.68,
  projectedRiskReductionPercent: 42.0,
  livesProtected: 1240,
  incidentsPrevented: 84,
  financialLossAvoidedUsd: '$4.2M / ₹35 Crore',
  complianceImprovementPercent: 14.5
};
