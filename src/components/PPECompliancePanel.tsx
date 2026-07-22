import React from 'react';
import { CameraFeed } from '../types';
import {
  Video,
  HardHat,
  ShieldCheck,
  AlertTriangle,
  Eye,
  Camera,
  Layers,
  Sparkles
} from 'lucide-react';

interface PPECompliancePanelProps {
  cameraFeeds: CameraFeed[];
}

export const PPECompliancePanel: React.FC<PPECompliancePanelProps> = ({
  cameraFeeds,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-cyan-950/60 border border-cyan-800/80 rounded-xl">
            <Video className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span>AI VISION PPE DETECTION ENGINE</span>
              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded border border-cyan-500/30">
                YOLOv8 DETECTOR
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Edge AI camera feed analytics with automated bounding-box PPE compliance enforcement.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>FPS: 30.0 • LATENCY: 12ms</span>
        </div>
      </div>

      {/* Aggregate PPE Compliance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
          <div className="text-[10px] font-semibold text-slate-400 uppercase">Helmet Compliance</div>
          <div className="text-2xl font-black font-mono text-emerald-400 my-1">92.4%</div>
          <div className="text-[10px] text-slate-500">Target &gt;90%</div>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
          <div className="text-[10px] font-semibold text-slate-400 uppercase">Mask / Respirator</div>
          <div className="text-2xl font-black font-mono text-amber-400 my-1">84.8%</div>
          <div className="text-[10px] text-amber-300/70">Required in Zone C</div>
        </div>

        <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl">
          <div className="text-[10px] font-semibold text-slate-400 uppercase">High-Vis Vest</div>
          <div className="text-2xl font-black font-mono text-emerald-400 my-1">98.1%</div>
          <div className="text-[10px] text-slate-500">High Visibility</div>
        </div>

        <div className="bg-slate-950 border border-red-500/50 p-3 rounded-xl">
          <div className="text-[10px] font-semibold text-red-400 uppercase">Workers Violating Rules</div>
          <div className="text-2xl font-black font-mono text-red-400 my-1">3 Active</div>
          <div className="text-[10px] text-red-300">Violations Snapshot Logged</div>
        </div>
      </div>

      {/* Mock Camera Feeds with Bounding Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cameraFeeds.map((feed) => (
          <div
            key={feed.id}
            className="bg-slate-950 border border-slate-800 rounded-xl p-4 shadow-xl relative"
          >
            {/* Feed Bar */}
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-xs text-slate-200">{feed.name}</span>
                <span className="font-mono text-[10px] text-cyan-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                  {feed.zone}
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                LIVE FEED
              </span>
            </div>

            {/* Mock Visual Frame / Bounding Box Canvas */}
            <div className="relative w-full h-56 bg-slate-900 rounded-lg overflow-hidden border border-slate-800 flex items-center justify-center">
              {/* Simulated Industrial Background Artwork */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-800 opacity-90" />
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

              {/* Bounding Box Mock Overlays */}
              {feed.detectedWorkers.map((w, idx) => {
                const isViolation = w.status === 'VIOLATION';
                return (
                  <div
                    key={idx}
                    style={{
                      top: `${w.box.top}%`,
                      left: `${w.box.left}%`,
                      width: `${w.box.width}%`,
                      height: `${w.box.height}%`,
                    }}
                    className={`absolute border-2 ${
                      isViolation ? 'border-red-500 bg-red-500/10 animate-pulse' : 'border-emerald-400 bg-emerald-400/10'
                    } rounded flex flex-col justify-between p-1 transition-all`}
                  >
                    <span
                      className={`text-[9px] font-mono font-bold px-1 rounded text-slate-950 ${
                        isViolation ? 'bg-red-400' : 'bg-emerald-400'
                      }`}
                    >
                      {w.label}
                    </span>

                    <span className="text-[8px] font-mono text-slate-200 bg-slate-950/80 px-1 rounded self-start">
                      Conf: 98.4%
                    </span>
                  </div>
                );
              })}

              {/* Camera Metadata Overlay */}
              <div className="absolute bottom-2 left-2 text-[9px] font-mono text-slate-400 bg-slate-950/80 px-2 py-1 rounded border border-slate-800">
                CAM_ID: {feed.id} • AI_DETECT_ONLINE
              </div>
            </div>

            {/* Camera Metrics Footer */}
            <div className="grid grid-cols-3 gap-2 mt-3 text-[11px] text-center">
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Helmet</span>
                <span className="font-mono font-bold text-emerald-400">{feed.helmetCompliance}%</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Mask</span>
                <span className="font-mono font-bold text-amber-400">{feed.maskCompliance}%</span>
              </div>
              <div className="bg-slate-900 p-2 rounded border border-slate-800">
                <span className="text-slate-400 text-[10px] block">Violations</span>
                <span className="font-mono font-bold text-red-400">{feed.activeViolations} Workers</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
