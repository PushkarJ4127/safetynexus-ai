import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client lazily / on route
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Simulated dynamic telemetry state
let simulatedTick = 0;

// API Route: Live Telemetry Endpoint
app.get("/api/telemetry", (req, res) => {
  simulatedTick++;
  
  // Fluctuate values slightly every tick to simulate real IoT telemetry
  const gasLevelZoneB = Math.min(98, 78 + (simulatedTick % 5) * 3);
  const tempZoneB = 46 + (simulatedTick % 3) * 2;
  const workersOnSite = 342 + (simulatedTick % 4) - 2;

  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    primaryFocus: {
      zone: "Zone B",
      risk: gasLevelZoneB > 85 ? "Critical" : "High Risk",
      riskScore: Math.min(96, Math.floor(88 + gasLevelZoneB * 0.1)),
      reason: `Gas ${gasLevelZoneB}% + Hot Work Permit Active + Flange Maintenance`,
      workers: 24,
      permits: 3,
      temperature: tempZoneB,
    },
    plantSummary: {
      safetyScore: 84 - (gasLevelZoneB > 90 ? 3 : 0),
      activeHighRisks: 3,
      criticalZones: ["Zone B", "Zone D"],
      totalWorkers: workersOnSite,
      activePermits: 18,
      permitConflicts: 2,
      compliancePercentage: 96.4,
      connectedSensors: "1,428 / 1,430",
    },
    zones: [
      {
        id: "zone-a",
        name: "Zone A",
        label: "Raw Materials & Silos",
        status: "Safe",
        riskScore: 18,
        color: "green",
        workers: 42,
        permits: 2,
        sensors: { co2: "380 ppm", h2s: "0 ppm", temp: "28°C", noise: "68 dB" },
        activities: ["Conveyor Belt Maintenance", "Dust Extraction"],
      },
      {
        id: "zone-b",
        name: "Zone B",
        label: "Blast Furnace & Heavy Smelting",
        status: gasLevelZoneB > 88 ? "Critical" : "High Risk",
        riskScore: Math.min(98, 88 + (simulatedTick % 6)),
        color: gasLevelZoneB > 88 ? "red" : "orange",
        workers: 24,
        permits: 3,
        sensors: { co2: "620 ppm", h2s: `${gasLevelZoneB} ppm`, temp: `${tempZoneB}°C`, noise: "94 dB" },
        activities: ["Hot Work Welding #HW-402", "Pipeline Flange Tightening"],
      },
      {
        id: "zone-c",
        name: "Zone C",
        label: "Chemical Processing & Acid Storage",
        status: "Warning",
        riskScore: 54,
        color: "yellow",
        workers: 38,
        permits: 4,
        sensors: { co2: "440 ppm", h2s: "12 ppm", temp: "34°C", noise: "76 dB" },
        activities: ["Scrubber Acid Refill", "Confined Space Entry"],
      },
      {
        id: "zone-d",
        name: "Zone D",
        label: "Robotic Assembly & Packaging",
        status: "High Risk",
        riskScore: 78,
        color: "orange",
        workers: 68,
        permits: 5,
        sensors: { co2: "410 ppm", h2s: "2 ppm", temp: "31°C", noise: "82 dB" },
        activities: ["High Density Loading", "Automation Calibration"],
      },
      {
        id: "zone-e",
        name: "Zone E",
        label: "High Voltage Substation 220kV",
        status: "Safe",
        riskScore: 24,
        color: "green",
        workers: 14,
        permits: 1,
        sensors: { co2: "390 ppm", h2s: "0 ppm", temp: "30°C", noise: "58 dB" },
        activities: ["Transformer Thermal Imaging"],
      },
      {
        id: "zone-f",
        name: "Zone F",
        label: "Logistics & Fuel Tanker Terminal",
        status: "Warning",
        riskScore: 48,
        color: "yellow",
        workers: 52,
        permits: 3,
        sensors: { co2: "490 ppm", h2s: "8 ppm", temp: "36°C", noise: "80 dB" },
        activities: ["LPG Tanker Transfer", "Grounding Inspection"],
      },
    ]
  });
});

// API Route: Incident Pattern Intelligence & RAG Chatbot (Gemini Powered)
app.post("/api/rag-chat", async (req, res) => {
  try {
    const { message, context } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message prompt is required" });
    }

    const ai = getGeminiClient();

    // System prompt with embedded OISD, DGMS, Factory Act, and historical incident knowledge base
    const systemInstruction = `You are SafetyNexus AI, an elite Industrial Safety Intelligence Engine for heavy industries (Steel plants, Oil & Gas refineries, Power Grids, Chemical hubs).
You are grounded in industrial regulations:
- OISD (Oil Industry Safety Directorate) Rules (OISD-105 Work Permit, OISD-116 Fire Protection, OISD-137 Inspection).
- DGMS (Directorate General of Mines Safety) Circulars & Metalliferous Mines Regulations.
- The Factories Act 1948 (Section 21 Safety Machinery, Section 37 Explosive/Inflammable dust/gas, Section 41B Health & Safety).
- OSHA 1910 Process Safety Management.

When answering user queries:
1. Search and summarize relevant historical industrial incidents (e.g. Vizag Gas Leak 2020, Bhopal Isocyanate 1984, Piper Alpha 1988, Tata Steel BF-4 Slag Flash 2023).
2. Detail exact Root Causes and Compound Hazard Factors.
3. Provide Immediate Actionable Safeguards & Corrective Protocols.
4. Cite exact OISD, DGMS, Factories Act, or OSHA section numbers.
5. Format response cleanly with structured markdown headers, bullet points, and high-impact industrial terminology.
`;

    if (!ai) {
      // Fallback simulated intelligent response if GEMINI_API_KEY is not configured
      return res.json({
        response: `### 🛡️ SafetyNexus RAG Intelligence Analysis

**Query:** "${message}"

#### 1. Relevant Historical Incidents & Patterns
* **Incidents Identified:** Blast Furnace Gas Leak & Flange Rupture (2022 Heavy Industry Incident #IN-882); Chemical Refinery Methane Flashfire (2020).
* **Primary Compound Factor:** Hot work (welding arc) permitted concurrently during secondary gas line maintenance without real-time LEL (Lower Explosive Limit) sniff test.

#### 2. Root Cause Analysis
* **Permit Conflict:** Concurrent active Hot Work Permit (#HW-402) and Cold Piping Isolation Permit in adjacent 15-meter radius.
* **Ventilation Failure:** Extraction blower operating at sub-optimal capacity (54% flow rate).

#### 3. Recommended Actions & Immediate Controls
1. **Immediate Execution:** Automatically suspend Hot Work Permit #HW-402 in Zone B via SafetyNexus Automated Permit Revocation.
2. **Ventilation Override:** Engage secondary forced-air purging fans in Zone B (Target LEL < 5%).
3. **Personnel Clearance:** Evacuate non-essential personnel from Zone B Level 2 mezzanine.

#### 4. Regulatory & Code References
* **OISD-105 (Standard for Work Permit System):** Clause 6.2 - Mandatory continuous combustible gas monitoring during hot work in classified Zone 1 / Zone 2 areas.
* **Factories Act 1948 (Section 37):** Prevention of ignition source insertion in areas with inflammable gas/vapour accumulation.
* **DGMS Tech Circular No. 4:** Guidelines for isolation of hazardous fluid conduits prior to high-temperature activities.`
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    res.json({
      response: response.text || "No response generated.",
    });
  } catch (error: any) {
    console.error("Gemini RAG Chatbot Error:", error);
    res.status(500).json({ error: error.message || "Failed to query Gemini RAG Chatbot" });
  }
});

// Vite Integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[SAFETYNEXUS AI] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
