import React from 'react';
import { useSystem } from '../../context/SystemContext';
import {
  Grid,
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
  HardDrive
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

export const AndroidX86TaskbarLauncher: React.FC = () => {
  const { installedApps, launchApp } = useSystem();

  return (
    <div className="w-full h-full p-8 flex flex-col justify-between select-none font-sans text-[#E0E0E0]">
      {/* Desktop Header */}
      <div className="flex items-center gap-2.5 p-3 px-4 bg-[#121212]/80 backdrop-blur-md rounded-2xl border border-white/10 self-start">
        <HardDrive className="w-4 h-4 text-white/80" />
        <span className="font-serif italic text-xs text-white/90">Android-x86 Desktop Workstation Mode</span>
      </div>

      {/* Desktop Grid Layout */}
      <div className="grid grid-flow-col grid-rows-4 gap-6 auto-cols-max my-auto">
        {installedApps.map(app => {
          const IconComp = ICON_MAP[app.iconName] || Grid;
          return (
            <div
              key={app.id}
              onClick={() => launchApp(app.id)}
              className="w-28 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 flex flex-col items-center text-center cursor-pointer transition-all hover:scale-105 shadow-xl"
            >
              <div className="p-2.5 rounded-xl bg-white/10 text-white mb-2 border border-white/10">
                <IconComp className="w-6 h-6" />
              </div>
              <span className="text-xs font-serif italic text-white/90 truncate w-full">
                {app.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
