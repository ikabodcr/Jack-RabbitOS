import React from 'react';
import { useSystem } from '../../context/SystemContext';
import {
  Cpu,
  Activity,
  Zap,
  Shield,
  Grid,
  Settings,
  Terminal,
  Sparkles,
  ShoppingBag,
  Folder,
  Globe,
  Code,
  Image,
  Calculator,
  FileText
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Settings,
  Cpu,
  Terminal,
  Sparkles,
  ShoppingBag,
  Folder,
  Globe,
  Code,
  Activity,
  Image,
  Calculator,
  FileText,
  LayoutGrid: Grid
};

export const CyberMatrixLauncher: React.FC = () => {
  const { installedApps, launchApp, systemStats } = useSystem();

  return (
    <div className="w-full h-full p-8 flex flex-col justify-between font-mono text-xs select-none">
      {/* Gamer HUD Top Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto w-full">
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-cyan-500/40 shadow-lg shadow-cyan-950/50 flex items-center justify-between">
          <div>
            <div className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Cpu className="w-4 h-4" /> x86_64 LOAD
            </div>
            <div className="text-xl font-bold text-slate-100">{systemStats.avgCpuLoad}%</div>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-cyan-500/30 border-t-cyan-400 flex items-center justify-center font-bold text-cyan-300">
            5.4G
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-purple-500/40 shadow-lg shadow-purple-950/50 flex items-center justify-between">
          <div>
            <div className="text-purple-400 font-bold flex items-center gap-1.5">
              <Activity className="w-4 h-4" /> ART JIT HEAP
            </div>
            <div className="text-xl font-bold text-slate-100">{(systemStats.ramUsedMB / 1024).toFixed(1)} GB</div>
          </div>
          <div className="text-purple-400 font-bold text-xs">{systemStats.fps} FPS</div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/80 border border-emerald-500/40 shadow-lg shadow-emerald-950/50 flex items-center justify-between">
          <div>
            <div className="text-emerald-400 font-bold flex items-center gap-1.5">
              <Zap className="w-4 h-4" /> HOUDINI NDK
            </div>
            <div className="text-xl font-bold text-slate-100">{systemStats.armHoudiniTranslationsPerSec}/s</div>
          </div>
          <div className="text-emerald-400 font-bold text-xs">TRANSLATOR</div>
        </div>
      </div>

      {/* Futuristic Apps Hexagon Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 max-w-5xl mx-auto my-auto w-full">
        {installedApps.map(app => {
          const IconComp = ICON_MAP[app.iconName] || Grid;
          return (
            <div
              key={app.id}
              onClick={() => launchApp(app.id)}
              className="p-4 rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-cyan-500/30 hover:border-cyan-400 hover:shadow-cyan-500/20 shadow-xl flex flex-col items-center cursor-pointer transition-all hover:scale-105 group text-center"
            >
              <div className="p-3 rounded-xl bg-cyan-950 text-cyan-400 group-hover:scale-110 transition-transform mb-2">
                <IconComp className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 truncate w-full">
                {app.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
