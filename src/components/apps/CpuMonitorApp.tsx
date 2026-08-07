import React from 'react';
import { useSystem } from '../../context/SystemContext';
import { Activity, Cpu, HardDrive, Zap } from 'lucide-react';

export const CpuMonitorApp: React.FC = () => {
  const { systemStats } = useSystem();

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 font-mono text-xs p-4 overflow-y-auto space-y-4">
      <div className="flex items-center gap-2 p-3 bg-slate-900 border border-slate-800 rounded-2xl">
        <Activity className="w-5 h-5 text-sky-400" />
        <div>
          <div className="font-bold text-sm text-slate-100">CPU-Z x86_64 System Monitor</div>
          <div className="text-[10px] text-slate-400">Live hardware telemetry & rendering metrics</div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
          <div className="text-slate-500 text-[10px]">AVG CPU LOAD</div>
          <div className="text-xl font-bold text-sky-400">{systemStats.avgCpuLoad}%</div>
        </div>

        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
          <div className="text-slate-500 text-[10px]">RAM USED</div>
          <div className="text-xl font-bold text-emerald-400">{(systemStats.ramUsedMB / 1024).toFixed(2)} GB</div>
        </div>

        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
          <div className="text-slate-500 text-[10px]">FPS RATE</div>
          <div className="text-xl font-bold text-purple-400">{systemStats.fps} FPS</div>
        </div>

        <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
          <div className="text-slate-500 text-[10px]">BINDER IPC</div>
          <div className="text-xl font-bold text-amber-400">{systemStats.binderIpcCallsPerSec}/s</div>
        </div>
      </div>

      {/* Cores breakdown */}
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
        <div className="font-bold text-xs text-sky-400">8x x86_64 Core Telemetry</div>
        <div className="space-y-2">
          {systemStats.cpuCores.map(core => (
            <div key={core.coreId} className="flex items-center gap-3">
              <span className="w-16 font-bold text-slate-400">Core #{core.coreId}</span>
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div style={{ width: `${core.usagePercent}%` }} className="h-full bg-sky-500" />
              </div>
              <span className="w-16 text-right font-mono text-sky-300">{core.frequencyGHz} GHz</span>
              <span className="w-12 text-right text-slate-500">{core.usagePercent}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
